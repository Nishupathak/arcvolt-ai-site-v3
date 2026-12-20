"use client";
import { useEffect, useRef, useState } from "react";
type Msg = { role: "user" | "assistant"; content: string };
type Mode = "idle" | "listening" | "thinking" | "speaking";
const chips = ["I want to build something", "I want to join the community", "Show me hackathons and jobs"];
const bullet = /^([•*-])\s+/;
const split = /(https?:\/\/[^\s)]*[^\s).,;:!?]|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g;
function label(u: string) {
  if (u.includes("chat.whatsapp.com")) return "WhatsApp group";
  if (u.includes("wa.me")) return "WhatsApp";
  if (u.includes("linkedin.com")) return "LinkedIn page";
  return u.replace(/^https?:\/\//, "");
}
function Linked({ t }: { t: string }) {
  return <>{t.split(split).map((p, i) => {
    if (/^https?:\/\//.test(p)) return <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="font-bold text-acc underline">{label(p)}</a>;
    if (/^[\w.+-]+@[\w-]+\./.test(p)) return <a key={i} href={`mailto:${p}`} className="font-bold text-acc underline">{p}</a>;
    return p;
  })}</>;
}
function Answer({ text }: { text: string }) {
  const lines = text.replace(/\*\*/g, "").split("\n").map(l => l.trim()).filter(Boolean);
  return <div className="space-y-1.5">{lines.map((l, i) => bullet.test(l)
    ? <p key={i} className="flex gap-2"><span className="text-acc">•</span><span><Linked t={l.replace(bullet, "")} /></span></p>
    : <p key={i}><Linked t={l} /></p>)}</div>;
}
export default function ArcDock() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: "Hi, I’m Arc, the Arcvolt AI assistant.\nAre you here to build something with our studio, or to join the developer community?" }]);
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("idle");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { const o = () => setOpen(true); addEventListener("arc-open", o); const t = setTimeout(() => setTeaser(true), 4000); return () => { removeEventListener("arc-open", o); clearTimeout(t); }; }, []);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [msgs, open]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  function speak(t: string) {
    if (!("speechSynthesis" in window)) return setMode("idle");
    speechSynthesis.cancel();
    const clean = t.replace(/\*\*/g, "").replace(/https?:\/\/\S+/g, "").replace(/(^|\n)\s*[•*-]\s+/g, "$1").replace(/\n+/g, ". ");
    const u = new SpeechSynthesisUtterance(clean); u.lang = "en-IN";
    u.onstart = () => setMode("speaking"); u.onend = () => setMode("idle");
    speechSynthesis.speak(u);
  }
  async function ask(q: string, viaMic = false) {
    if (!q.trim() || mode === "thinking") return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next); setText(""); setMode("thinking");
    let reply = "Sorry, I had a connection problem. Please try again.";
    try { const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) }); reply = (await r.json()).reply ?? reply; } catch {}
    setMsgs([...next, { role: "assistant", content: reply }]);
    if (viaMic) speak(reply); else setMode("idle");
  }
  function mic() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { setMsgs(m => [...m, { role: "assistant", content: "Voice input isn’t supported in this browser. Please type instead." }]); return; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const r = new SR(); r.lang = "en-IN";
    r.onstart = () => setMode("listening"); r.onresult = (e: any) => ask(e.results[0][0].transcript, true);
    r.onerror = () => setMode("idle"); r.onend = () => setMode(m => (m === "listening" ? "idle" : m));
    r.start();
  }
  return (<>
    {!open && (
      <div className="fixed bottom-[5.25rem] right-3 z-50 flex items-center gap-3 sm:bottom-[5.5rem] sm:right-4">
        {teaser && <span className="hidden rounded-full border border-line bg-panel px-3 py-1.5 font-mono text-xs shadow-lg sm:block">Questions? Ask Arc</span>}
        <button onClick={() => setOpen(true)} aria-label="Ask Arc, the site assistant" className="relative h-12 w-12 sm:h-14 sm:w-14">
          <span className="absolute inset-0 animate-ping rounded-full bg-acc/30" />
          <span className="orb relative block !h-full !w-full" data-m="idle" />
        </button>
      </div>
    )}
    <aside aria-hidden={!open} className={`fixed inset-x-2 bottom-[5.25rem] top-[7rem] z-50 flex flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl transition duration-300 sm:inset-x-auto sm:bottom-[5.5rem] sm:right-4 sm:top-auto sm:h-[30rem] sm:max-h-[calc(100vh-9rem)] sm:w-full sm:max-w-sm ${open ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-6 opacity-0"}`}>
      <div className="flex items-center gap-3 border-b border-line p-3">
        <span className="orb block" data-m={mode} style={{ width: 36, height: 36 }} />
        <div className="flex-1"><p className="font-mono text-sm font-bold">Arc</p><p className="font-mono text-[11px] text-mute">{mode === "idle" ? "studio + community assistant" : mode}</p></div>
        <button onClick={() => setOpen(false)} aria-label="Close assistant" className="px-2 py-1 text-mute hover:text-fg">✕</button>
      </div>
      <div ref={box} className="flex-1 space-y-2 overflow-y-auto p-3 text-sm leading-relaxed">
        {msgs.map((m, i) => m.role === "user"
          ? <p key={i} className="ml-8 rounded-xl bg-acc/15 p-2">{m.content}</p>
          : <div key={i} className="mr-8 rounded-xl border border-line bg-bg p-3"><Answer text={m.content} /></div>)}
        {msgs.length === 1 && <div className="flex flex-wrap gap-2 pt-1">{chips.map(c => <button key={c} onClick={() => ask(c)} className="rounded-full border border-line px-3 py-2 text-xs text-acc hover:bg-acc/10">{c}</button>)}</div>}
        {mode === "thinking" && <p className="font-mono text-xs text-acc">thinking…</p>}
      </div>
      <form onSubmit={e => { e.preventDefault(); ask(text); }} className="flex gap-2 border-t border-line p-3">
        <button type="button" onClick={mic} aria-label="Speak" className={`rounded-md border px-3 ${mode === "listening" ? "border-acc bg-acc/15" : "border-line"}`}>🎙</button>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Ask about the studio or community…" className="min-w-0 flex-1 rounded-md border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-acc" />
        <button className="rounded-md bg-acc px-4 font-mono text-xs font-bold text-bg">send</button>
      </form>
    </aside>
  </>);
}