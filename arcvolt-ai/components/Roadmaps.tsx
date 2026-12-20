"use client";
import { useState } from "react";
import { BASE, groups, roadmaps } from "@/lib/roadmaps";
export default function Roadmaps() {
  const [g, setG] = useState("All");
  const list = roadmaps.filter(r => g === "All" || r.g === g);
  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">{groups.map(x => <button key={x} onClick={() => setG(x)} className={`rounded border px-3 py-1 font-mono text-xs ${g === x ? "border-acc bg-acc/10 text-acc" : "border-line text-mute"}`}>{x}</button>)}</div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(r => (
          <a key={r.s} href={BASE + r.s} target="_blank" rel="noopener noreferrer" className="group rounded-xl border border-line bg-panel p-4 transition hover:border-acc">
            <div className="flex items-start justify-between gap-2"><h3 className="font-mono font-bold">{r.t}</h3>{r.star && <span className="rounded bg-ok/15 px-2 py-0.5 font-mono text-[10px] text-ok">start here</span>}</div>
            <p className="mt-2 text-sm text-mute">{r.d}</p>
            <p className="mt-3 font-mono text-xs text-acc group-hover:underline">via roadmap.sh ↗</p>
          </a>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-mute">Roadmaps are made by roadmap.sh, a free community project. We only link to them. All credit to their authors.</p>
    </div>
  );
}