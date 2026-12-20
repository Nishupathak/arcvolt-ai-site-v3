"use client";
import { useEffect, useState } from "react";
export default function ThemeToggle() {
  const [t, setT] = useState("dark");
  useEffect(() => setT(document.documentElement.dataset.theme || "dark"), []);
  const flip = () => { const n = t === "dark" ? "light" : "dark"; setT(n); document.documentElement.dataset.theme = n; try { localStorage.setItem("t", n); } catch {} };
  return <button onClick={flip} aria-label="Toggle light and dark mode" className="rounded-md border border-line px-3 py-1 font-mono text-xs text-mute hover:text-fg">{t === "dark" ? "☀ light" : "☾ dark"}</button>;
}
