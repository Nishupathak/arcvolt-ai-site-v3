"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup";

export default function AuthForm({ initialMode }: { initialMode: AuthMode }) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [next, setNext] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    const destination = new URLSearchParams(window.location.search).get("next");
    setNext(destination === "community" ? destination : null);
    if (new URLSearchParams(window.location.search).has("error")) {
      setError("Sign-in could not be completed. Please try again.");
    }
  }, []);

  function getRedirectUrl() {
    const next = new URLSearchParams(window.location.search).get("next");
    const target = next === "community" ? "?next=community" : "";
    return `${window.location.origin}/auth/callback${target}`;
  }

  async function requestOtp() {
    setBusy(true);
    setError("");
    setMessage("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Sign-in is not configured yet. Please try again later.");
      setBusy(false);
      return;
    }

    const { error: authError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        shouldCreateUser: mode === "signup",
        ...(mode === "signup" && name.trim() ? { data: { full_name: name.trim() } } : {}),
      },
    });

    setBusy(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setOtpSent(true);
    setOtp("");
    setMessage("We sent a 6-digit code to your email.");
  }

  async function submitEmailAuth(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!otpSent) {
      await requestOtp();
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Sign-in is not configured yet. Please try again later.");
      setBusy(false);
      return;
    }

    const { error: authError } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: otp.trim(),
      type: "email",
    });

    setBusy(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    window.location.assign(next === "community" ? "/?section=community" : "/");
  }

  async function continueWithGoogle() {
    setError("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Sign-in is not configured yet. Please try again later.");
      return;
    }

    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: getRedirectUrl() },
    });
    if (authError) setError(authError.message);
  }

  const field = "w-full rounded-md border border-line bg-bg p-3 text-sm focus:border-acc focus:outline-none";
  return (
    <div className="w-full max-w-md rounded-2xl border border-line bg-panel p-6 shadow-xl md:p-8">
      <p className="font-mono text-xs uppercase tracking-[.2em] text-ok">Arcvolt community</p>
      <h1 className="mt-3 font-mono text-2xl font-bold">{mode === "signup" ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-2 text-sm text-mute">Sign in to share your thoughts and take part in the community.</p>

      <form onSubmit={submitEmailAuth} className="mt-6 grid gap-4">
        {!otpSent && mode === "signup" && <input value={name} onChange={event => setName(event.target.value)} maxLength={60} placeholder="Your name (optional)" autoComplete="name" className={field} />}
        <input value={email} onChange={event => setEmail(event.target.value)} type="email" required readOnly={otpSent} autoComplete="email" placeholder="Email address" className={`${field} ${otpSent ? "opacity-70" : ""}`} />
        {otpSent && <input value={otp} onChange={event => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" minLength={6} maxLength={6} required placeholder="6-digit email code" aria-label="6-digit email verification code" className={`${field} text-center font-mono tracking-[.4em]`} />}
        <button disabled={busy} className="rounded-md bg-acc px-5 py-3 font-mono text-sm font-bold text-bg hover:opacity-90 disabled:opacity-60">
          {busy ? (otpSent ? "verifying…" : "sending code…") : (otpSent ? "Verify code" : "Send email code")}
        </button>
      </form>

      {otpSent && <div className="mt-3 flex justify-between gap-4 text-xs text-mute">
        <button type="button" onClick={() => { setOtpSent(false); setOtp(""); setMessage(""); setError(""); }} className="hover:text-acc">change email</button>
        <button type="button" disabled={busy} onClick={() => void requestOtp()} className="hover:text-acc disabled:opacity-50">resend code</button>
      </div>}

      <div className="my-5 flex items-center gap-3 text-xs text-mute"><span className="h-px flex-1 bg-line" />or<span className="h-px flex-1 bg-line" /></div>
      <button onClick={continueWithGoogle} className="w-full rounded-md border border-line px-5 py-3 font-mono text-sm hover:border-acc">Continue with Google</button>

      {message && <p role="status" className="mt-4 text-sm text-ok">{message}</p>}
      {error && <p role="alert" className="mt-4 text-sm text-red-500">{error}</p>}

      <p className="mt-6 text-center text-sm text-mute">
        {mode === "signup" ? "Already a member? " : "New to Arcvolt? "}
        <button onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setOtpSent(false); setOtp(""); setError(""); setMessage(""); }} className="font-bold text-acc hover:underline">
          {mode === "signup" ? "Sign in" : "Create account"}
        </button>
      </p>
      <a href={next === "community" ? "/?section=community" : "/"} className="mt-6 block text-center font-mono text-xs text-mute hover:text-acc">← Back to the site</a>
    </div>
  );
}
