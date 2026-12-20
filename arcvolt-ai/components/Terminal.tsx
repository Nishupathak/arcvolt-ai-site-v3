"use client";
import { useEffect, useRef, useState } from "react";
import { hackathons } from "@/lib/hackathons";
import { events } from "@/lib/events";
const JUMP = ["about", "jobs", "sheets", "roadmaps", "community", "contact"];
const OUT: Record<string, string[]> = {
  help: ["quote · ask <question> · hackathons · events · chat · login", "about · jobs · sheets · roadmaps · community · contact · stack · whoami · clear"],
  whoami: ["arcvolt.ai: a developer studio and a free developer community."],
  stack: ["Next.js · TypeScript · Tailwind · Node APIs · LLM agents · voice"],
};
const STEPS: [string, string][] = [["name", "your name?"], ["email", "your email?"], ["type", "what do you need? website / web app / ai agent / other"], ["message", "describe it in one line"]];
type Flow = { step: number; data: Record<string, string> } | null;
export default function Terminal() {
  const [log, setLog] = useState<string[]>(["$ help", ...OUT.help]);
  const [v, setV] = useState("");
  const [flow, setFlow] = useState<Flow>(null);
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [log]);
  const push = (...l: string[]) => setLog(x => [...x, ...l]);
  async function finish(d: Record<string, string>) {
    setBusy(true);
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: d.name, email: d.email, type: d.type, message: d.message }) }).catch(() => null);
    push(r && r.ok ? "✔ sent. We will reply within one working day." : "✖ could not send. Type quote and try again.");
    setBusy(false);
  }
  async function ask(q: string) {
    setBusy(true); push("… thinking");
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: [{ role: "user", content: q }] }) });
      const d = await r.json(); setLog(x => [...x.slice(0, -1), "arc ›\n" + String(d.reply).replace(/\*\*/g, "")]);
    } catch { setLog(x => [...x.slice(0, -1), "✖ connection problem"]); }
    setBusy(false);
  }
  function run(c: string) {
    const raw = c.trim(); if (!raw || busy) return;
    if (flow) {
      push("› " + raw);
      if (raw.toLowerCase() === "cancel") { setFlow(null); push("cancelled."); return; }
      const key = STEPS[flow.step][0];
      if (key === "email" && !/^\S+@\S+\.\S+$/.test(raw)) { push("that does not look like an email. try again."); return; }
      const data = { ...flow.data, [key]: raw };
      if (flow.step + 1 < STEPS.length) { setFlow({ step: flow.step + 1, data }); push(STEPS[flow.step + 1][1]); } else { setFlow(null); finish(data); }
      return;
    }
    const k = raw.toLowerCase();
    if (k === "clear") { setLog([]); return; }
    push("$ " + raw);
    if (k === "quote") { setFlow({ step: 0, data: {} }); push("let’s get you a quote. type cancel to stop.", STEPS[0][1]); return; }
    if (k === "chat") { window.dispatchEvent(new CustomEvent("arc-open")); push("→ opening Arc"); return; }
    if (k === "login") { window.dispatchEvent(new CustomEvent("auth-open")); push("→ opening sign in"); return; }
    if (k.startsWith("ask ")) { ask(raw.slice(4)); return; }
    if (k === "hackathons") {
      const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
      const l = hackathons.filter(h => h.by >= today).sort((a, b) => a.by.localeCompare(b.by)).slice(0, 5).map(h => `› ${h.t} · ${h.type} · apply by ${h.by}`);
      push(...(l.length ? l : ["no open hackathons right now."]), "open the jobs tab for links.");
      return;
    }
    if (k === "events") { push(...(events.length ? events.map(e => `› ${e.t} · ${e.mode} · ${e.d} ${e.time}`) : ["no events yet."]), "open the jobs tab to RSVP."); return; }
    if (JUMP.includes(k)) { window.dispatchEvent(new CustomEvent("goto", { detail: k })); push(`→ opening ${k}`); return; }
    push(...(OUT[k] ?? [`command not found: ${k}. Try help`]));
  }
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-panel font-mono text-sm shadow-xl">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2 text-xs text-mute"><i className="h-3 w-3 rounded-full bg-red-400" /><i className="h-3 w-3 rounded-full bg-yellow-400" /><i className="h-3 w-3 rounded-full bg-ok" /><span className="ml-2">arcvolt — command center</span></div>
      <div ref={box} data-scroll className="h-64 space-y-1 overflow-y-auto p-4">{log.map((l, i) => <p key={i} className={`whitespace-pre-line ${l.startsWith("$") ? "text-fg" : l.startsWith("✔") ? "text-ok" : l.startsWith("arc ›") ? "text-acc" : "text-mute"}`}>{l}</p>)}</div>
      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-2">{["quote", "hackathons", "ask how do projects work", "jobs", "chat"].map(c => <button key={c} onClick={() => run(c)} className="rounded border border-line px-2 py-1 text-xs text-acc hover:bg-acc/10">{c}</button>)}</div>
      <form onSubmit={e => { e.preventDefault(); run(v); setV(""); }} className="flex gap-2 border-t border-line px-4 py-3"><span className="text-ok">{flow ? "›" : "$"}</span><input value={v} onChange={e => setV(e.target.value)} placeholder={flow ? "type your answer…" : "type a command, try quote"} className="flex-1 bg-transparent outline-none" autoComplete="off" /></form>
    </div>
  );
}