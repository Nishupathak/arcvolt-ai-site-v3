"use client";
import { useEffect, useState } from "react";
import { authHeader } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
type Row = { name: string; what: string; companyUrl: string; city: string; role: string; level: string; deadline?: string; seen: string; link: string };
type Res = { verdict: string; strengths: string[]; improvements: string[]; missing: string[]; keywords: string[]; rewrite: string };
const pill = (on: boolean) => `rounded border px-3 py-1 font-mono text-xs ${on ? "border-acc bg-acc/10 text-acc" : "border-line text-mute"}`;
const card = "rounded-lg border border-line bg-panel p-4";
const openAuth = () => window.dispatchEvent(new CustomEvent("auth-open"));
const goCommunity = () => window.dispatchEvent(new CustomEvent("goto", { detail: "community" }));

function StartupList() {
  const user = useUser();
  const [data, setData] = useState<{ rows: Row[]; total: number; updated: string; gated: boolean } | null>(null);
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  useEffect(() => {
    let active = true;
    setLoadError("");
    authHeader()
      .then(headers => fetch("/api/startups", { headers }))
      .then(async response => {
        if (!response.ok) throw new Error("Could not load startup listings.");
        return response.json();
      })
      .then(result => { if (active) setData(result); })
      .catch(() => { if (active) setLoadError("Could not load startup listings. Please refresh and try again."); });
    return () => { active = false; };
  }, [user]);
  async function download() {
    setBusy(true);
    setDownloadError("");
    try {
      const r = await fetch("/api/startups?format=xlsx", { headers: await authHeader() });
      if (r.status === 401) { openAuth(); setDownloadError("Please sign in to download the full Excel sheet."); return; }
      if (!r.ok) throw new Error("Download failed.");
      const url = URL.createObjectURL(await r.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = "arcvolt-startups-hiring.xlsx";
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setDownloadError("Could not prepare the spreadsheet. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (loadError) return <p role="alert" className="font-mono text-sm text-red-500">{loadError}</p>;
  if (!data) return <p className="font-mono text-sm text-mute">loading…</p>;
  return (
    <div>
      <p className="mb-4 text-sm text-mute">Startup roles for early-career developers in India. List updated {data.updated}. Showing {data.rows.length} of {data.total}.</p>
      {data.rows.length === 0 ? <p className="text-sm text-mute">No startups listed yet.</p> : (
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[850px] border-collapse text-left text-sm">
            <thead className="bg-panel font-mono text-xs text-mute"><tr>
              <th className="border-b border-line p-3">Company</th><th className="border-b border-line p-3">Role</th>
              <th className="border-b border-line p-3">Location / level</th><th className="border-b border-line p-3">Deadline</th>
              <th className="border-b border-line p-3">Last seen open</th><th className="border-b border-line p-3">Listing</th>
            </tr></thead>
            <tbody>{data.rows.map(s => (
              <tr key={s.name + s.role} className="align-top even:bg-panel/60">
                <td className="border-b border-line p-3"><p className="font-bold">{s.name}</p><p className="mt-1 max-w-xs text-xs text-mute">{s.what}</p></td>
                <td className="border-b border-line p-3">{s.role}</td>
                <td className="border-b border-line p-3">{s.city}<br /><span className="text-xs text-mute">{s.level}</span></td>
                <td className="border-b border-line p-3 text-mute">{s.deadline ?? "Not listed"}</td>
                <td className="border-b border-line p-3 text-mute">{s.seen}</td>
                <td className="border-b border-line p-3"><a href={s.link} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-acc hover:underline">view listing ↗</a></td>
              </tr>))}</tbody>
          </table>
        </div>
      )}
      {data.gated ? <div className="mt-5 rounded-xl border border-acc/40 bg-acc/5 p-5">
        <p className="font-mono text-sm font-bold text-fg">You’re seeing a preview of the startup list</p>
        <p className="mt-2 max-w-2xl text-sm text-mute">Sign in to unlock every listing and download the complete, formatted Excel sheet. Join the community for new opportunities and updates as they’re shared.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={openAuth} className="rounded-md bg-acc px-5 py-2 font-mono text-sm font-bold text-bg hover:opacity-90">sign in to unlock the full sheet</button>
          <button onClick={goCommunity} className="rounded-md border border-line px-5 py-2 font-mono text-sm text-acc hover:border-acc">explore the community →</button>
        </div>
      </div> : <div className="mt-5 flex flex-wrap items-center gap-3">
        <button onClick={download} disabled={busy} className="rounded-md bg-acc px-5 py-2 font-mono text-sm font-bold text-bg hover:opacity-90 disabled:opacity-60">{busy ? "preparing…" : "download Excel sheet (.xlsx)"}</button>
        <button onClick={goCommunity} className="font-mono text-xs text-acc underline">get new startup openings in the community →</button>
      </div>}
      {downloadError && <p role="alert" className="mt-3 font-mono text-xs text-red-500">{downloadError}</p>}
      <div className="mt-3">
        <p className="font-mono text-xs text-mute">Deadlines aren’t always published. Check the listing for the latest status and closing date before applying.</p>
      </div>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return <div><h4 className="mb-1 font-mono text-sm font-bold">{title}</h4><ul className="space-y-1 text-sm">{items.map((t, i) => <li key={i} className="flex gap-2"><span className="text-acc">•</span><span>{t}</span></li>)}</ul></div>;
}

function ResumeCheck() {
  const user = useUser();
  const roles = ["Frontend", "Backend", "Full Stack", "Software Engineer", "AI/ML", "Data", "DevOps", "Other"];
  const [role, setRole] = useState("Software Engineer");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<Res | null>(null);
  const b64 = (f: File) => new Promise<string>((ok, bad) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = bad; r.readAsDataURL(f); });
  function pick(f: File | null) {
    setErr("");
    if (f && f.size > 3 * 1024 * 1024) { setErr("That PDF is over 3 MB. Please use a smaller file or paste the text."); return; }
    setFile(f);
  }
  async function analyze() {
    setErr(""); setRes(null);
    if (!user && (await authHeader()).Authorization === undefined) { openAuth(); return; }
    setBusy(true);
    try {
      const body: Record<string, string> = { role };
      if (file) body.pdf = await b64(file); else body.text = text;
      const r = await fetch("/api/resume", { method: "POST", headers: { "Content-Type": "application/json", ...(await authHeader()) }, body: JSON.stringify(body) });
      const d = await r.json();
      if (!r.ok) { if (r.status === 401) openAuth(); setErr(d.error ?? "Something went wrong."); } else setRes(d.result);
    } catch { setErr("Connection problem. Please try again."); }
    setBusy(false);
  }
  const f = "w-full rounded-md border border-line bg-bg p-3 text-sm focus:border-acc focus:outline-none";
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <label className="block font-mono text-xs text-mute">Target role<select value={role} onChange={e => setRole(e.target.value)} className={`${f} mt-1`}>{roles.map(r => <option key={r}>{r}</option>)}</select></label>
        <label className="block font-mono text-xs text-mute">Upload PDF (max 3 MB)<input type="file" accept="application/pdf" onChange={e => pick(e.target.files?.[0] ?? null)} className={`${f} mt-1`} /></label>
        {!file && <label className="block font-mono text-xs text-mute">…or paste your resume text<textarea value={text} onChange={e => setText(e.target.value)} rows={7} placeholder="Paste your resume here" className={`${f} mt-1`} /></label>}
        <button onClick={analyze} disabled={busy} className="rounded-md bg-acc px-5 py-2 font-mono text-sm font-bold text-bg hover:opacity-90 disabled:opacity-60">{busy ? "checking… (up to 30 seconds)" : user ? "check my resume" : "sign in to check my resume"}</button>
        {err && <p className="font-mono text-xs text-red-500">{err}</p>}
        <p className="font-mono text-[11px] leading-relaxed text-mute">Free, 3 checks per day. Your resume is sent to Google’s Gemini to write the feedback. We don’t store it. Please remove sensitive details like ID or bank numbers first. This is AI feedback, not a hiring decision.</p>
      </div>
      <div className="rounded-xl border border-line bg-panel p-5">
        {!res ? <p className="text-sm text-mute">Your feedback will appear here: a short verdict, strengths, fixes, what’s missing and keywords to consider.</p> : (
          <div className="space-y-4">
            <p className="text-sm">{res.verdict}</p>
            <List title="Strengths" items={res.strengths} />
            <List title="Fix these first" items={res.improvements} />
            <List title="Missing or unclear" items={res.missing} />
            {res.keywords.length > 0 && <div><h4 className="mb-1 font-mono text-sm font-bold">Keywords (only if you truly have them)</h4><div className="flex flex-wrap gap-2">{res.keywords.map(k => <span key={k} className="rounded-full border border-line px-3 py-1 text-xs text-acc">{k}</span>)}</div></div>}
            {res.rewrite && <div><h4 className="mb-1 font-mono text-sm font-bold">Sample rewrite</h4><p className="rounded-md border border-line bg-bg p-3 text-sm">{res.rewrite}</p></div>}
            <button onClick={goCommunity} className="font-mono text-xs text-acc underline">get startup openings every week in the community →</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Toolkit() {
  const [tab, setTab] = useState<"startups" | "resume">("startups");
  return (
    <div>
      <div className="mb-5 flex gap-2"><button className={pill(tab === "startups")} onClick={() => setTab("startups")}>startups hiring</button><button className={pill(tab === "resume")} onClick={() => setTab("resume")}>resume check</button></div>
      {tab === "startups" ? <StartupList /> : <ResumeCheck />}
    </div>
  );
}