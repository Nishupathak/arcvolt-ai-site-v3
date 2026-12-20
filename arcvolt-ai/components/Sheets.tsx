"use client";
import { useEffect, useState } from "react";
import { sheets, channels } from "@/lib/sheet";
const col: Record<string, string> = { Easy: "text-ok", Medium: "text-yellow-500", Hard: "text-red-500" };
const pill = (on: boolean) => `rounded border px-3 py-1 font-mono text-xs ${on ? "border-acc bg-acc/10 text-acc" : "border-line text-mute"}`;
export default function Sheets() {
  const [view, setView] = useState<"practice" | "channels">("practice");
  const [sid, setSid] = useState(sheets[0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem("sheet2") || "{}")); } catch {} }, []);
  const toggle = (k: string) => { const n = { ...done, [k]: !done[k] }; setDone(n); try { localStorage.setItem("sheet2", JSON.stringify(n)); } catch {} };
  const s = sheets.find(x => x.id === sid)!;
  const n = s.items.filter((_, i) => done[`${s.id}:${i}`]).length;
  return (
    <div>
      <div className="mb-5 flex gap-2"><button className={pill(view === "practice")} onClick={() => setView("practice")}>practice sheets</button><button className={pill(view === "channels")} onClick={() => setView("channels")}>youtube channels</button></div>
      {view === "practice" ? (<>
        <div className="mb-5 flex flex-wrap gap-2">{sheets.map(x => <button key={x.id} className={pill(sid === x.id)} onClick={() => setSid(x.id)}>{x.title}</button>)}</div>
        <div className="rounded-xl border border-line bg-panel p-5">
          <p className="text-sm text-acc">{s.concept}</p>
          <p className="mb-2 mt-4 font-mono text-xs text-mute">{n} / {s.items.length} done</p>
          <div className="mb-4 h-2 rounded bg-line"><div className="h-2 rounded bg-ok transition-all" style={{ width: `${(n / s.items.length) * 100}%` }} /></div>
          <ul className="grid gap-2 md:grid-cols-2">{s.items.map((i, k) => { const key = `${s.id}:${k}`; return (
            <li key={key} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!done[key]} onChange={() => toggle(key)} aria-label={`Mark done: ${i.t}`} />
              {i.u ? <a href={i.u} target="_blank" rel="noopener noreferrer" className={`flex-1 hover:underline ${done[key] ? "text-mute line-through" : ""}`}>{i.t} ↗</a> : <span className={`flex-1 ${done[key] ? "text-mute line-through" : ""}`}>{i.t}</span>}
              <span className={`font-mono text-xs ${i.d ? col[i.d] : "text-acc"}`}>{i.d ?? "concept"}</span>
            </li>); })}</ul>
        </div>
      </>) : (
        <div className="grid gap-4 md:grid-cols-2">{channels.map(c => (
          <div key={c.cat} className="rounded-xl border border-line bg-panel p-5">
            <h3 className="mb-3 font-mono font-bold">{c.cat}</h3>
            <ul className="space-y-2">{c.list.map(ch => <li key={ch.h}><a href={`https://www.youtube.com/@${ch.h}`} target="_blank" rel="noopener noreferrer" className="block rounded border border-line p-2 text-sm hover:border-acc"><span className="font-bold">{ch.n}</span> <span className="font-mono text-xs text-acc">youtube ↗</span><br /><span className="text-xs text-mute">{ch.f}</span></a></li>)}</ul>
          </div>))}</div>
      )}
    </div>
  );
}