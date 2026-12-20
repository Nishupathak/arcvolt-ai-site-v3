"use client";
import { useState } from "react";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const form = e.currentTarget, body = Object.fromEntries(new FormData(form));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setState(r.ok ? "ok" : "error"); if (r.ok) form.reset();
  }
  const f = "w-full rounded-md border border-line bg-panel p-3 font-mono text-sm focus:border-acc focus:outline-none";
  return (
    <form onSubmit={onSubmit} className="grid max-w-xl gap-4">
      <input name="name" required placeholder="name" className={f} />
      <input name="email" type="email" required placeholder="email" className={f} />
      <select name="type" className={f}><option>Website</option><option>Web app</option><option>AI agent</option><option>Something else</option></select>
      <textarea name="message" required rows={5} placeholder="what do you want to build?" className={f} />
      <button disabled={state === "sending"} className="rounded-md bg-acc px-6 py-3 font-mono text-sm font-bold text-bg hover:opacity-90 disabled:opacity-60">{state === "sending" ? "sending…" : "send enquiry →"}</button>
      {state === "ok" && <p className="font-mono text-sm text-ok">✔ sent. We reply within one working day.</p>}
      {state === "error" && <p className="font-mono text-sm text-red-500">✖ failed. Check the fields and try again.</p>}
    </form>
  );
}
