"use client";
import { useEffect, useState } from "react";
import { supabase, authReady } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
export default function AuthButton() {
  const user = useUser();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { const o = () => setOpen(true); addEventListener("auth-open", o); return () => removeEventListener("auth-open", o); }, []);
  useEffect(() => { if (user) setOpen(false); }, [user]);
  async function sendCode(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    setBusy(false);
    if (error) setMsg(error.message); else { setStep("code"); setMsg("We sent a code to your email."); }
  }
  async function verify(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase.auth.verifyOtp({ email, token: code.trim(), type: "email" });
    setBusy(false);
    if (error) setMsg("That code didn’t work. Check it and try again.");
  }
  const google = () => supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.origin } });
  const f = "w-full rounded-md border border-line bg-bg p-3 font-mono text-sm focus:border-acc focus:outline-none";
  const name = (user?.user_metadata?.full_name as string | undefined) ?? user?.email?.split("@")[0];
  return (<>
    {user
      ? <span className="flex items-center gap-2 font-mono text-xs text-mute"><span className="hidden sm:inline">✔ {name}</span><button onClick={() => supabase.auth.signOut()} className="rounded border border-line px-2 py-1 hover:text-fg">sign out</button></span>
      : <button onClick={() => setOpen(true)} className="rounded-md bg-acc px-3 py-1 font-mono text-xs font-bold text-bg hover:opacity-90">sign in</button>}
    {open && (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
        <div className="w-full max-w-sm rounded-2xl border border-line bg-panel p-6 shadow-2xl" onClick={e => e.stopPropagation()} role="dialog" aria-label="Sign in">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-mono text-lg font-bold">Sign in or sign up</h2><button onClick={() => setOpen(false)} aria-label="Close" className="text-mute">✕</button></div>
          {!authReady ? <p className="text-sm text-mute">Sign-in is not set up yet. Add the Supabase keys to .env.local.</p> : (<>
            <button onClick={google} className="mb-4 w-full rounded-md border border-line p-3 font-mono text-sm hover:border-acc">Continue with Google</button>
            <p className="mb-3 text-center font-mono text-xs text-mute">or use an email code</p>
            {step === "email" ? (
              <form onSubmit={sendCode} className="grid gap-3"><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" className={f} /><button disabled={busy} className="rounded-md bg-acc p-3 font-mono text-sm font-bold text-bg disabled:opacity-60">{busy ? "sending…" : "send code"}</button></form>
            ) : (
              <form onSubmit={verify} className="grid gap-3"><input inputMode="numeric" required value={code} onChange={e => setCode(e.target.value)} placeholder="6-digit code" className={f} /><button disabled={busy} className="rounded-md bg-acc p-3 font-mono text-sm font-bold text-bg disabled:opacity-60">{busy ? "checking…" : "verify and sign in"}</button><button type="button" onClick={() => { setStep("email"); setMsg(""); }} className="font-mono text-xs text-mute underline">use a different email</button></form>
            )}
            {msg && <p className="mt-3 font-mono text-xs text-mute">{msg}</p>}
          </>)}
        </div>
      </div>
    )}
  </>);
}