import { buildKB } from "@/lib/kb";
import { limit } from "@/lib/ratelimit";
type Msg = { role: "user" | "assistant"; content: string };
const FALLBACK = "Sorry, I couldn’t answer that right now. Please use the Let’s talk form and we’ll reply soon.";

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const lim = limit(ip);
  if (!lim.ok) return Response.json({ reply: lim.msg });

  const body = (await req.json().catch(() => ({}))) as { messages?: Msg[] };
  const msgs = (body.messages ?? []).slice(-6).map(m => ({ role: m.role, content: String(m.content).slice(0, 300) }));
  while (msgs.length && msgs[0].role === "assistant") msgs.shift();
  if (!msgs.length) return Response.json({ reply: "Hi! Ask me anything about our studio or community." });

  const gKey = process.env.GEMINI_API_KEY;
  const aKey = process.env.ANTHROPIC_API_KEY;

  if (gKey) {
    const models = [process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite", "gemini-3.5-flash"];
    for (const model of models) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": gKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: buildKB() }] },
            contents: msgs.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
            generationConfig: { maxOutputTokens: 512, temperature: 0.3 },
          }),
        });
        const data = await r.json().catch(() => null);
        if (r.status === 404) { console.error("Gemini model not found:", model); continue; }
        if (!r.ok) { console.error("Gemini error", r.status, JSON.stringify(data)?.slice(0, 400)); return Response.json({ reply: FALLBACK }); }
        const text = (data?.candidates?.[0]?.content?.parts ?? []).filter((p: any) => p.text && !p.thought).map((p: any) => p.text).join("").trim();
        if (!text) console.error("Gemini returned no text", JSON.stringify(data)?.slice(0, 400));
        return Response.json({ reply: text || FALLBACK });
      } catch (e) { console.error("Gemini request failed", e); return Response.json({ reply: FALLBACK }); }
    }
    return Response.json({ reply: FALLBACK });
  }

  if (aKey) {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": aKey, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5", max_tokens: 300, system: buildKB(), messages: msgs }),
      });
      const data = await r.json();
      if (!r.ok) console.error("Anthropic error", r.status, JSON.stringify(data)?.slice(0, 400));
      return Response.json({ reply: data?.content?.[0]?.text ?? FALLBACK });
    } catch (e) { console.error("Anthropic request failed", e); return Response.json({ reply: FALLBACK }); }
  }

  return Response.json({ reply: "I’m not connected yet. Please use the Let’s talk form and we’ll reply soon." });
}