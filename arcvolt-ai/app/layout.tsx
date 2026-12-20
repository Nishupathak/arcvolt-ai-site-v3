import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
export const metadata: Metadata = {
  title: "arcvolt.ai",
  description: "A developer studio and community. We build websites, web apps and AI agents.",
};
const init = `try{document.documentElement.dataset.theme=localStorage.getItem("t")||"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning className={`${body.variable} ${mono.variable}`}><head><script dangerouslySetInnerHTML={{ __html: init }} /></head><body>{children}</body></html>;
}