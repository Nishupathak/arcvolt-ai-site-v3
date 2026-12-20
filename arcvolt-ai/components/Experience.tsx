"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import Terminal from "./Terminal";
import ContactForm from "./ContactForm";
import Opportunities from "./Opportunities";
import Sheets from "./Sheets";
import Roadmaps from "./Roadmaps";
import Toolkit from "./Toolkit";
import Community from "./Community";
import { EMAIL, WHATSAPP_URL, TELEGRAM_URL, BOOKING_URL, has } from "@/lib/config";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
const tabs = [["home.tsx", "home"], ["about.md", "about"], ["terminal.sh", "terminal"], ["jobs.feed", "jobs"], ["sheets.dev", "sheets"], ["roadmaps.map", "roadmaps"], ["toolkit.app", "toolkit"], ["community.md", "community"], ["lets-talk.ts", "contact"]];
const LAST = tabs.length - 1;
const tag = "mb-3 font-mono text-sm text-ok";
const h2 = "mb-6 font-mono text-2xl font-bold md:mb-8 md:text-4xl";
const box = "rounded-xl border border-line bg-panel p-5";
const outline = "rounded-md border border-line bg-panel px-5 py-2 font-mono text-sm hover:border-acc";
export default function Experience() {
  const [idx, setIdx] = useState(0);
  const [wide, setWide] = useState(false);
  const cur = useRef(0), lock = useRef(false);
  const touch = useRef<{ y: number; down: boolean; up: boolean } | null>(null);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = useCallback((i: number) => {
    if (i < 0 || i >= tabs.length || i === cur.current || lock.current) return;
    lock.current = true; cur.current = i; setIdx(i);
    setTimeout(() => { lock.current = false; }, 900);
  }, []);
  const step = (dir: number) => {
    const el = refs.current[cur.current]; if (!el) return;
    const more = dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2;
    if (!more) go(cur.current + dir);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") step(1);
      if (e.key === "ArrowUp" || e.key === "PageUp") step(-1);
    };
    const jump = (e: Event) => go(tabs.findIndex(t => t[1] === (e as CustomEvent).detail));
    addEventListener("keydown", key); addEventListener("goto", jump);
    return () => { removeEventListener("keydown", key); removeEventListener("goto", jump); };
  }, [go]);
  useEffect(() => {
    const m = matchMedia("(min-width: 768px)");
    const f = () => setWide(m.matches); f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  useEffect(() => { tabRefs.current[idx]?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }, [idx]);
  const state = (i: number) => (i === idx ? "active" : i < idx ? "before" : "after");
  const sec = (i: number) => ({ ref: (el: HTMLElement | null) => { refs.current[i] = el; }, className: `stage-sec tone-${i % 8}`, "data-s": state(i) });
  const wrap = "mx-auto flex min-h-full max-w-6xl items-center px-5 pb-24 pt-8 md:px-6 md:py-10";
  return (<>
    <div className="fixed inset-x-0 top-14 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <nav role="tablist" className="flex overflow-x-auto">
        {tabs.map(([name], i) => <button key={name} ref={el => { tabRefs.current[i] = el; }} role="tab" aria-selected={idx === i} onClick={() => go(i)} className={`whitespace-nowrap border-b-2 px-4 py-3 font-mono text-sm transition md:px-5 ${idx === i ? "border-acc bg-panel text-fg" : "border-transparent text-mute hover:text-fg"}`}>{name}</button>)}
      </nav>
      <div className="h-0.5 bg-acc transition-all duration-700" style={{ width: `${((idx + 1) / tabs.length) * 100}%` }} />
    </div>
    <div className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:flex">
      {tabs.map(([name], i) => <button key={name} aria-label={`Go to ${name}`} onClick={() => go(i)} className={`h-3 w-3 rounded-full border border-acc transition ${idx === i ? "scale-125 bg-acc" : "bg-transparent"}`} />)}
    </div>
    <div className="fixed inset-x-0 bottom-[4.75rem] top-[6.5rem] overflow-hidden"
      onWheel={e => { if ((e.target as HTMLElement).closest("[data-scroll]")) return; if (Math.abs(e.deltaY) > 20) step(e.deltaY > 0 ? 1 : -1); }}
      onTouchStart={e => {
        const t = e.target as HTMLElement;
        if (t.tagName === "CANVAS" || t.closest("[data-scroll],input,textarea,select")) { touch.current = null; return; }
        const el = refs.current[cur.current];
        touch.current = { y: e.touches[0].clientY, down: !el || el.scrollTop + el.clientHeight >= el.scrollHeight - 2, up: !el || el.scrollTop <= 2 };
      }}
      onTouchEnd={e => {
        const t = touch.current; if (!t) return;
        const d = t.y - e.changedTouches[0].clientY;
        if (d > 60 && t.down) go(cur.current + 1); else if (d < -60 && t.up) go(cur.current - 1);
        touch.current = null;
      }}>
      <section {...sec(0)}><div className={wrap}><div className="rise-in grid w-full items-center gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <p className={tag}>● available for new projects</p>
          <h1 className="font-mono text-3xl font-bold leading-tight md:text-5xl">We build websites, web apps and <span className="text-acc">AI agents</span>.</h1>
          <p className="mt-5 max-w-lg text-base text-mute md:mt-6 md:text-lg">A developer studio and community. We build for clients, and help coders learn, find opportunities and ship real projects.</p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <button onClick={() => go(LAST)} className="rounded-md bg-acc px-6 py-3 font-mono text-sm font-bold text-bg hover:opacity-90">start a project</button>
            <button onClick={() => window.dispatchEvent(new CustomEvent("arc-open"))} className="rounded-md border border-line bg-panel px-6 py-3 font-mono text-sm hover:border-acc">ask Arc</button>
            <button onClick={() => go(2)} className="rounded-md border border-line bg-panel px-6 py-3 font-mono text-sm hover:border-acc">try the terminal</button>
          </div>
          <p className="mt-6 font-mono text-xs text-mute md:mt-8">scroll, swipe or press ↓ to continue</p>
        </div>
        <div>
          <div className={`${wide ? "h-[340px]" : "h-[230px]"} cursor-grab`}>{idx === 0 && <Scene light={!wide} />}</div>
          <p className="text-center font-mono text-xs text-mute">// a live node network. drag to rotate it.</p>
        </div>
      </div></div></section>
      <section {...sec(1)}><div className={wrap}><div className="rise-in w-full">
        <p className={tag}>// about.md</p><h2 className={h2}>A developer studio with a community behind it.</h2>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="space-y-4 text-mute"><p>Arcvolt AI is a small studio of developers. We build business websites, web apps and AI agents, and we keep the team small so you always talk to the people building your product.</p><p>We also run a free community where developers and coders learn, share jobs and hackathons, and build projects together. We may invite members to a project or the team based on their performance in the group.</p></div>
          <div className="grid gap-3">{[["Talk first", "We start with a call, not a price list."], ["Small team", "You deal directly with the builders."], ["Ship in weeks", "Regular previews so you see progress early."]].map(([t, d]) => <div key={t} className={box}><h3 className="font-mono font-bold">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></div>)}</div>
        </div>
      </div></div></section>
      <section {...sec(2)}><div className={wrap}><div className="rise-in w-full"><p className={tag}>// terminal.sh</p><h2 className={h2}>Get a quote, ask a question, find a hackathon.</h2><Terminal /></div></div></section>
      <section {...sec(3)}><div className={wrap}><div className="rise-in w-full"><p className={tag}>// jobs.feed</p><h2 className={h2}>Jobs, hackathons and events in one place.</h2><Opportunities /></div></div></section>
      <section {...sec(4)}><div className={wrap}><div className="rise-in w-full"><p className={tag}>// sheets.dev</p><h2 className={h2}>Interview practice sheets and channels to learn from.</h2><Sheets /></div></div></section>
      <section {...sec(5)}><div className={wrap}><div className="rise-in w-full"><p className={tag}>// roadmaps.map</p><h2 className={h2}>Not sure where to start? Pick a roadmap.</h2><Roadmaps /></div></div></section>
      <section {...sec(6)}><div className={wrap}><div className="rise-in w-full"><p className={tag}>// toolkit.app</p><h2 className={h2}>Free tools to help you get hired.</h2><Toolkit /></div></div></section>
      <section {...sec(7)}><div className={wrap}><div className="rise-in w-full"><p className={tag}>// community.md</p><h2 className={h2}>Build with other developers.</h2><Community /></div></div></section>
      <section {...sec(8)}><div className={wrap}><div className="rise-in grid w-full gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <p className={tag}>// lets-talk.ts</p><h2 className={h2}>Let’s talk about your project.</h2>
          <p className="max-w-md text-mute">Every project is different, so we don’t publish a price list. Tell us what you need and we reply within one working day with a fixed quote.</p>
          <ol className="mt-6 space-y-3 font-mono text-sm">{["Free discovery call", "Written scope and fixed price", "Build with regular previews"].map((s, i) => <li key={s} className="flex gap-3"><span className="text-acc">0{i + 1}</span>{s}</li>)}</ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className="rounded-md bg-acc px-5 py-2 font-mono text-sm font-bold text-bg hover:opacity-90">email us</a>
            {has(BOOKING_URL) && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={outline}>book a free call</a>}
            {has(TELEGRAM_URL) && <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className={outline}>message on Telegram</a>}
            {has(WHATSAPP_URL) && <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={outline}>chat on WhatsApp</a>}
          </div>
          <p className="mt-4 font-mono text-xs text-mute">Prefer the form? Fill it in and we reply within one working day.</p>
        </div>
        <ContactForm />
      </div></div></section>
    </div>
  </>);
}