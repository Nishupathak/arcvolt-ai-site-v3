import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: v("bg"), panel: v("panel"), line: v("line"), fg: v("fg"), mute: v("mute"), acc: v("acc"), ok: v("ok") },
    fontFamily: { body: ["var(--font-body)"], mono: ["var(--font-mono)"] },
  } },
} satisfies Config;
