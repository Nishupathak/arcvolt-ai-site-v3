"use client";
import { useEffect, useRef, useState } from "react";
import { supabase, authReady } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
export default function AuthButton() {
  const user = useUser();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [accountMsg, setAccountMsg] = useState("");
  const accountRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { const o = () => setOpen(true); addEventListener("auth-open", o); return () => removeEventListener("auth-open", o); }, []);
  useEffect(() => { if (user) setOpen(false); else { setMenuOpen(false); setProfileOpen(false); } }, [user]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeMenu = (event: PointerEvent) => {
      if (!accountRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeMenu);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", closeMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);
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
  const metadataName = user?.user_metadata?.full_name ?? user?.user_metadata?.name;
  const name = (typeof metadataName === "string" && metadataName.trim() ? metadataName.trim() : user?.email?.split("@")[0]) ?? "Member";
  const initial = Array.from(name.trim())[0]?.toLocaleUpperCase() ?? "M";
  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) setAccountMsg(error.message);
    else { setMenuOpen(false); setAccountMsg(""); }
  }
  return (<>
    {user
      ? <div ref={accountRef} className="relative">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => { setMenuOpen(value => !value); setAccountMsg(""); }}
            aria-label="Open account menu"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-panel font-mono text-sm font-bold text-acc transition hover:border-acc hover:bg-acc/10"
          >{initial}</button>
          {menuOpen && <div role="menu" aria-label="Account menu" className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-line bg-panel p-2 shadow-2xl">
            <div className="border-b border-line px-3 py-2">
              <p className="truncate font-mono text-sm font-bold text-fg">{name}</p>
              {user.email && <p className="truncate font-mono text-xs text-mute">{user.email}</p>}
            </div>
            <button type="button" role="menuitem" onClick={() => { setMenuOpen(false); setProfileOpen(true); }} className="mt-1 w-full rounded-md px-3 py-2 text-left font-mono text-sm text-fg hover:bg-bg">My profile</button>
            <button type="button" role="menuitem" onClick={signOut} className="w-full rounded-md px-3 py-2 text-left font-mono text-sm text-fg hover:bg-bg">Log out</button>
            {accountMsg && <p role="alert" className="px-3 py-2 font-mono text-xs text-red-500">{accountMsg}</p>}
          </div>}
          {profileOpen && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={() => setProfileOpen(false)}>
            <div className="w-full max-w-sm rounded-2xl border border-line bg-panel p-6 shadow-2xl" onClick={event => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="profile-title">
              <div className="mb-5 flex items-center justify-between"><h2 id="profile-title" className="font-mono text-lg font-bold">My profile</h2><button type="button" onClick={() => setProfileOpen(false)} aria-label="Close profile" className="text-mute">✕</button></div>
              <div className="grid gap-4">
                <div><p className="font-mono text-xs text-mute">Name</p><p className="mt-1 break-words text-sm text-fg">{name}</p></div>
                <div><p className="font-mono text-xs text-mute">Email</p><p className="mt-1 break-words text-sm text-fg">{user.email || "Not available"}</p></div>
              </div>
            </div>
          </div>}
        </div>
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