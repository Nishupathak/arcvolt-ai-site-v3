import { getUserFromReq } from "@/lib/serverAuth";
import { events } from "@/lib/events";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(req: Request) {
  const user = await getUserFromReq(req);
  if (!user) return Response.json({ ok: false, error: "Please sign in before RSVPing." }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "RSVP details must be valid JSON." }, { status: 400 });
  }
  if (!isRecord(body)) {
    return Response.json({ ok: false, error: "Please provide valid RSVP details." }, { status: 400 });
  }

  const eventId = typeof body.event === "string" ? body.event : "";
  const event = events.find(item => item.id === eventId);
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = user.email ?? "";
  if (!event) return Response.json({ ok: false, error: "That event could not be found." }, { status: 400 });
  if (!name || name.length > 80 || phone.length > 20 || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ ok: false, error: "Please check your name and account email, then try again." }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO) {
    console.error("RSVP email delivery is not configured.");
    return Response.json({ ok: false, error: "RSVP email delivery is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Arcvolt AI <onboarding@resend.dev>", to: process.env.CONTACT_TO, reply_to: email, subject: `RSVP: ${event.t} from ${name}`, text: `Event: ${event.t}\nDate: ${event.d} · ${event.time}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}` }),
    });
    if (!response.ok) {
      console.error("RSVP email provider returned an error:", response.status);
      return Response.json({ ok: false, error: "Your RSVP could not be sent. Please try again later." }, { status: 502 });
    }
  } catch (error) {
    console.error("Could not deliver RSVP notification:", error instanceof Error ? error.message : "Unknown error.");
    return Response.json({ ok: false, error: "Your RSVP could not be sent. Please try again later." }, { status: 502 });
  }

  return Response.json({ ok: true }, { status: 201 });
}