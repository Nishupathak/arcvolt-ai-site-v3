import { createClient } from "@supabase/supabase-js";
import { authConfigured, getUserFromReq } from "@/lib/serverAuth";
const hits = new Map<string, number[]>();
const tooMany = (id: string, max: number, win: number) => {
  const now = Date.now(), a = (hits.get(id) ?? []).filter(t => now - t < win);
  if (a.length >= max) return true;
  a.push(now); hits.set(id, a); return false;
};
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({} as any));
  const user = await getUserFromReq(req);
  if (authConfigured() && !user) return Response.json({ ok: false, error: "login" }, { status: 401 });
  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (tooMany(user?.id ?? ip, 10, 3600e3)) return Response.json({ ok: false, error: "slow" }, { status: 429 });

  const event = String(body.event ?? "").slice(0, 80);
  const name = String(body.name ?? "").trim().slice(0, 80);
  const phone = String(body.phone ?? "").slice(0, 20);
  const email = user?.email ?? String(body.email ?? "");
  if (!event || !name || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false }, { status: 400 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const dbOn = !!url && !!key && !!token, mailOn = !!process.env.RESEND_API_KEY && !!process.env.CONTACT_TO;
  let saved = false, sent = false;
  if (dbOn) {
    const sb = createClient(url!, key!, { global: { headers: { Authorization: `Bearer ${token}` } } });
    const { error } = await sb.from("rsvps").insert({ event, name, email, phone: phone || null });
    saved = !error || error.code === "23505"; // 23505 = already RSVP'd
    if (error && error.code !== "23505") console.error("RSVP save failed:", error.code, error.message);
  }
  if (mailOn) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Arcvolt AI <onboarding@resend.dev>", to: process.env.CONTACT_TO, reply_to: email, subject: `RSVP: ${event} from ${name}`, text: `Event: ${event}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}` }),
    }).catch(() => null);
    sent = !!r && r.ok;
    if (!sent) console.error("RSVP email failed");
  }
  if (!dbOn && !mailOn) console.log("RSVP:", { event, name, email, phone });
  if ((dbOn || mailOn) && !saved && !sent) return Response.json({ ok: false }, { status: 502 });
  return Response.json({ ok: true });
}