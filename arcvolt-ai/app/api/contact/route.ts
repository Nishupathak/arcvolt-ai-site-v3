export async function POST(req: Request) {
  const { name, email, type, message } = await req.json();
  if (!name || !/^\S+@\S+\.\S+$/.test(email ?? "") || !message) return Response.json({ ok: false }, { status: 400 });
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Arcvolt AI <onboarding@resend.dev>", to: process.env.CONTACT_TO, reply_to: email, subject: `New ${type} enquiry from ${name}`, text: message }),
    });
    if (!r.ok) return Response.json({ ok: false }, { status: 502 });
  } else console.log("Enquiry:", { name, email, type, message });
  return Response.json({ ok: true });
}
