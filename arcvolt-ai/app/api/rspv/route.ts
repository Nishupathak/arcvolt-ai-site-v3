import { authConfigured, getUserFromReq } from "@/lib/serverAuth";
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const user = await getUserFromReq(req);
  if (authConfigured() && !user) return Response.json({ ok: false, error: "login" }, { status: 401 });
  const event = String(body.event ?? "").slice(0, 80);
  const name = String(body.name ?? "").trim().slice(0, 80);
  const phone = String(body.phone ?? "").slice(0, 20);
  const email = user?.email ?? String(body.email ?? "");
  if (!event || !name || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false }, { status: 400 });
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Arcvolt AI <onboarding@resend.dev>", to: process.env.CONTACT_TO, reply_to: email, subject: `RSVP: ${event} from ${name}`, text: `Event: ${event}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}` }),
    });
    if (!r.ok) return Response.json({ ok: false }, { status: 502 });
  } else console.log("RSVP:", { event, name, email, phone });
  return Response.json({ ok: true });
}