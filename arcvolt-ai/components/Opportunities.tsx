"use client";
import { useEffect, useState } from "react";
import { hackathons } from "@/lib/hackathons";
import { events } from "@/lib/events";
import { authReady, authHeader } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
type Job = { title: string; company: string; location: string; url: string; date: string };
const cats = [["frontend", "Frontend"], ["backend", "Backend"], ["fullstack", "Full Stack"], ["swe", "SWE"], ["web", "Web"], ["devops", "DevOps"], ["aiml", "AI/ML"]];
const Q: Record<string, string> = { frontend: "frontend developer", backend: "backend developer", fullstack: "full stack developer", swe: "software engineer", web: "web developer", devops: "devops engineer", aiml: "machine learning engineer" };
const pill = (on: boolean) => `rounded border px-3 py-1 font-mono text-xs ${on ? "border-acc bg-acc/10 text-acc" : "border-line text-mute"}`;
const card = "rounded-lg border border-line bg-panel p-4";
const openAuth = () => window.dispatchEvent(new CustomEvent("auth-open"));
function JoinCta({ text }: { text: string }) {
  return <li className="flex"><button onClick={() => window.dispatchEvent(new CustomEvent("goto", { detail: "community" }))} className="flex w-full flex-col justify-center rounded-lg border border-dashed border-acc bg-acc/5 p-4 text-left text-sm"><span className="font-bold text-acc">{text}</span><span className="mt-2 font-mono text-xs">join the community →</span></button></li>;
}
function SignInCard({ text }: { text: string }) {
  return <li className="flex"><button onClick={openAuth} className="flex w-full flex-col justify-center rounded-lg border border-dashed border-line bg-panel p-4 text-left text-sm"><span className="font-bold">{text}</span><span className="mt-2 font-mono text-xs text-acc">sign in →</span></button></li>;
}
function SearchLinks({ cat }: { cat: string }) {
  const q = encodeURIComponent(Q[cat]);
  const label = cats.find(c => c[0] === cat)?.[1];
  const links = [
    ["LinkedIn", `https://www.linkedin.com/jobs/search/?keywords=${q}&location=India`],
    ["Indeed India", `https://in.indeed.com/jobs?q=${q}&l=India`],
    ["Naukri", `https://www.naukri.com/${Q[cat].replace(/ /g, "-")}-jobs`],
  ];
  return (
    <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {links.map(([n, u]) => <li key={n} className={card}><p className="font-bold">{n}</p><p className="text-sm text-mute">Latest {label} jobs in India</p><a href={u} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-xs text-acc hover:underline">search ↗</a></li>)}
      <JoinCta text="More openings, referrals and daily updates are shared in our community." />
    </ul>
  );
}
function Jobs() {
  const [cat, setCat] = useState("frontend");
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    setJobs(null);
    fetch(`/api/jobs?cat=${cat}`).then(r => r.json()).then(d => { setJobs(d.jobs ?? []); setMissing(!!d.missingKey); }).catch(() => setJobs([]));
  }, [cat]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">{cats.map(([k, n]) => <button key={k} className={pill(cat === k)} onClick={() => setCat(k)}>{n}</button>)}</div>
      {jobs === null ? <p className="font-mono text-sm text-mute">loading jobs…</p> : missing || jobs.length === 0 ? <SearchLinks cat={cat} /> : (
        <>
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {jobs.slice(0, 6).map((j, i) => <li key={i} className={card}><p className="font-bold">{j.title}</p><p className="text-sm text-mute">{j.company} · {j.location}</p><a href={j.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-xs text-acc hover:underline">apply ↗</a></li>)}
            <JoinCta text="More openings, referrals and daily updates are shared in our community." />
          </ul>
          <p className="mt-4 font-mono text-xs text-mute">India listings · Jobs by <a href="https://www.adzuna.in" target="_blank" rel="noopener noreferrer" className="underline">Adzuna</a></p>
        </>
      )}
    </div>
  );
}
function Hackathons() {
  const user = useUser();
  const member = !authReady || !!user;
  const [today, setToday] = useState<string | null>(null);
  const [kind, setKind] = useState("All");
  useEffect(() => { setToday(new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10)); }, []);
  if (!today) return <p className="font-mono text-sm text-mute">loading…</p>;
  const all = hackathons.filter(h => kind === "All" || h.type === kind);
  const open = all.filter(h => h.by >= today).sort((a, b) => a.by.localeCompare(b.by));
  const upcoming = open.slice(0, member ? 12 : 6);
  const closed = all.filter(h => h.by < today).sort((a, b) => b.by.localeCompare(a.by)).slice(0, 3);
  const left = (by: string) => Math.round((Date.parse(by) - Date.parse(today)) / 864e5);
  const badge = (by: string) => { const n = left(by); return n === 0 ? "closes today" : n === 1 ? "closes tomorrow" : `closes in ${n} days`; };
  return (
    <div>
      <div className="mb-4 flex gap-2">{["All", "Hackathon", "Ideathon"].map(k => <button key={k} className={pill(kind === k)} onClick={() => setKind(k)}>{k}</button>)}</div>
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {upcoming.map(h => (
          <li key={h.t} className={card}>
            <div className="flex items-center justify-between gap-2 font-mono text-xs"><span className="text-ok">{h.type} · {h.mode}</span><span className={left(h.by) <= 3 ? "text-yellow-500" : "text-acc"}>{badge(h.by)}</span></div>
            <p className="mt-1 font-bold">{h.t}</p>
            <p className="mt-1 text-sm text-mute">{h.d}{h.p ? ` · ${h.p}` : ""}</p>
            <a href={h.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-xs text-acc hover:underline">details & apply ↗</a>
          </li>
        ))}
        {!member && open.length > 6 && <SignInCard text={`Sign in to see all ${open.length} open hackathons and ideathons.`} />}
        <JoinCta text="We collect hackathons and ideathons from everywhere. Members get them first, with deadlines." />
        {closed.length > 0 && <li className="col-span-full mt-2 font-mono text-xs text-mute">// deadline passed</li>}
        {closed.map(h => (
          <li key={h.t} className={`${card} opacity-60`}>
            <div className="flex items-center justify-between gap-2 font-mono text-xs"><span className="text-mute">{h.type} · {h.mode}</span><span className="text-red-500">deadline passed</span></div>
            <p className="mt-1 font-bold">{h.t}</p>
            <p className="mt-1 text-sm text-mute">{h.d}</p>
            <span className="mt-3 inline-block font-mono text-xs text-mute">registration closed</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
function Events() {
  const user = useUser();
  const gated = !user;
  const [open, setOpen] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error" | "login">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  async function rsvp(e: React.FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const body = { event: id, name: String(f.get("name") ?? ""), phone: String(f.get("phone") ?? "") };
    setState("sending");
    setErrorMessage("");
    try {
      const r = await fetch("/api/rsvp", { method: "POST", headers: { "Content-Type": "application/json", ...(await authHeader()) }, body: JSON.stringify(body) });
      const result: { error?: string } = await r.json().catch(() => ({}));
      if (r.status === 401) { setState("login"); return; }
      if (!r.ok) {
        setErrorMessage(result.error ?? "Your RSVP could not be submitted. Please try again.");
        setState("error");
        return;
      }
      setState("ok");
    } catch {
      setErrorMessage("Could not connect to the RSVP service. Please try again.");
      setState("error");
    }
  }
  const f = "rounded border border-line bg-bg p-2 text-sm focus:border-acc focus:outline-none";
  const nm = (user?.user_metadata?.full_name as string | undefined) ?? "";
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {[...events].sort((a, b) => a.d.localeCompare(b.d)).map(ev => (
        <li key={ev.id} className={card}>
          <p className="font-mono text-xs text-ok">{ev.mode} · {ev.d} · {ev.time}</p>
          <p className="mt-1 font-bold">{ev.t}</p>
          <p className="text-sm text-mute">{ev.place}</p>
          <p className="mt-2 text-sm text-mute">{ev.desc}</p>
          {gated
            ? <button onClick={openAuth} className="mt-3 rounded border border-acc px-4 py-2 font-mono text-xs text-acc hover:bg-acc/10">sign in to RSVP</button>
            : open === ev.id ? (state === "ok" ? <p className="mt-3 font-mono text-sm text-ok">✔ You’re in. We’ll email you the details.</p> : (
              <form onSubmit={e => rsvp(e, ev.id)} className="mt-3 grid gap-2">
                {user && <p className="font-mono text-xs text-mute">RSVP as {user.email}</p>}
                <input name="name" required defaultValue={nm} placeholder="name" className={f} />
                <input name="phone" placeholder="phone (optional)" className={f} />
                <button disabled={state === "sending"} className="rounded bg-acc px-4 py-2 font-mono text-xs font-bold text-bg">{state === "sending" ? "sending…" : "confirm RSVP"}</button>
                {state === "login" && <p className="font-mono text-xs text-yellow-500">Please sign in again, then retry.</p>}
                {state === "error" && <p role="alert" className="font-mono text-xs text-red-500">{errorMessage}</p>}
              </form>
            )) : <button onClick={() => { setOpen(ev.id); setState("idle"); setErrorMessage(""); }} className="mt-3 rounded bg-acc px-4 py-2 font-mono text-xs font-bold text-bg">RSVP</button>}
        </li>
      ))}
      <JoinCta text="New events are announced first in our community." />
    </ul>
  );
}
export default function Opportunities() {
  const [tab, setTab] = useState<"jobs" | "hack" | "events">("jobs");
  return (
    <div>
      <div className="mb-5 flex gap-2"><button className={pill(tab === "jobs")} onClick={() => setTab("jobs")}>jobs</button><button className={pill(tab === "hack")} onClick={() => setTab("hack")}>hackathons</button><button className={pill(tab === "events")} onClick={() => setTab("events")}>our events</button></div>
      {tab === "jobs" && <Jobs />}{tab === "hack" && <Hackathons />}{tab === "events" && <Events />}
    </div>
  );
}