"use client";
import { useEffect, useState } from "react";
import { authReady, authHeader } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import Reviews from "./Reviews";
const perks = [["Weekly contest", "Solve problems together and compare answers."], ["Project teams", "Build real projects with other developers."], ["Opportunities", "Jobs, hackathons and events shared first."], ["Learning together", "Practice sheets, roadmaps and peers to study with."]];
export default function Community() {
  const user = useUser();
  const [url, setUrl] = useState("");
  const gated = authReady && !user;
  useEffect(() => {
    if (gated) { setUrl(""); return; }
    authHeader().then(h => fetch("/api/join", { headers: h })).then(r => r.json()).then(d => setUrl(d.url || "")).catch(() => setUrl(""));
  }, [gated]);
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-4">{perks.map(([t, d]) => <div key={t} className="rounded-xl border border-line bg-panel p-5"><h3 className="font-mono font-bold">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}</div>
      <div className="my-8 flex flex-wrap items-center gap-4">
        {gated
          ? <button onClick={() => window.dispatchEvent(new CustomEvent("auth-open"))} className="rounded-md bg-acc px-6 py-3 font-mono text-sm font-bold text-bg hover:opacity-90">sign in to join →</button>
          : url
            ? <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-md bg-acc px-6 py-3 font-mono text-sm font-bold text-bg hover:opacity-90">join the community →</a>
            : <span className="rounded-md border border-line px-6 py-3 font-mono text-sm text-mute">group link coming soon</span>}
        <span className="max-w-md text-sm text-mute">Free to join. Sign in with your email to get the group link and RSVP to events.</span>
      </div>
      <Reviews />
    </div>
  );
}