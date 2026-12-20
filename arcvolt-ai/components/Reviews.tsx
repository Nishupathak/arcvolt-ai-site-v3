"use client";
import { useEffect, useState } from "react";
import { supabase, authReady } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
type R = { id: string; name: string; rating: number; body: string };
export default function Reviews() {
  const user = useUser();
  const [list, setList] = useState<R[] | null>(null);
  const [rating, setRating] = useState(5);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "dup" | "error">("idle");
  useEffect(() => {
    if (!authReady) { setList([]); return; }
    supabase.from("reviews").select("id,name,rating,body").eq("approved", true).order("created_at", { ascending: false }).limit(6).then(({ data }) => setList((data as R[]) ?? []));
  }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = new FormData(e.currentTarget);
    const { error } = await supabase.from("reviews").insert({ name: String(f.get("name")), rating, body: String(f.get("body")) });
    setState(error ? (error.code === "23505" ? "dup" : "error") : "ok");
  }
  const f = "w-full rounded-md border border-line bg-bg p-3 text-sm focus:border-acc focus:outline-none";
  return (
    <div>
      <h3 className="mb-4 font-mono text-lg font-bold">What members say</h3>
      {list === null ? <p className="font-mono text-sm text-mute">loading…</p> : list.length === 0 ? <p className="text-sm text-mute">No reviews yet. Be the first to share your feedback.</p> : (
        <ul className="grid gap-3 md:grid-cols-3">{list.map(r => <li key={r.id} className="rounded-xl border border-line bg-panel p-4"><p className="text-yellow-500">{"★".repeat(r.rating)}<span className="text-line">{"★".repeat(5 - r.rating)}</span></p><p className="mt-2 text-sm">{r.body}</p><p className="mt-3 font-mono text-xs text-mute">— {r.name}</p></li>)}</ul>
      )}
      <div className="mt-6 max-w-xl">
        {!authReady ? <p className="font-mono text-xs text-mute">Reviews open soon.</p> : !user ? <button onClick={() => window.dispatchEvent(new CustomEvent("auth-open"))} className="rounded-md border border-acc px-4 py-2 font-mono text-sm text-acc hover:bg-acc/10">sign in to write a review</button> : state === "ok" ? <p className="font-mono text-sm text-ok">✔ Thank you! Your review will appear after we approve it.</p> : (
          <form onSubmit={submit} className="grid gap-3">
            <input name="name" required minLength={2} maxLength={40} placeholder="display name" className={f} />
            <div className="flex gap-1" role="radiogroup" aria-label="Rating">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`} className={`text-2xl ${n <= rating ? "text-yellow-500" : "text-line"}`}>★</button>)}</div>
            <textarea name="body" required minLength={10} maxLength={500} rows={3} placeholder="your feedback (10–500 characters)" className={f} />
            <button disabled={state === "sending"} className="rounded-md bg-acc px-5 py-2 font-mono text-sm font-bold text-bg disabled:opacity-60">{state === "sending" ? "posting…" : "post review"}</button>
            {state === "dup" && <p className="font-mono text-xs text-yellow-500">You have already posted a review.</p>}
            {state === "error" && <p className="font-mono text-xs text-red-500">Something went wrong. Try again.</p>}
          </form>
        )}
      </div>
    </div>
  );
}