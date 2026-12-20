import { EMAIL, LINKEDIN_URL, WHATSAPP_URL } from "@/lib/config";
const items = ["WEBSITES", "WEB APPS", "AI AGENTS", "JOBS", "HACKATHONS", "CODING SHEETS", "ROADMAPS", "COMMUNITY"];
const ic = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
export default function Footer() {
  const link = "flex items-center gap-2 hover:text-acc";
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 h-[4.75rem] border-t border-line bg-bg/95 backdrop-blur">
      <div className="h-8 overflow-hidden border-b border-line/60 bg-acc/5" aria-hidden="true">
        <div className="marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs leading-8 text-mute">
          {[...items, ...items, ...items, ...items].map((t, i) => <span key={i}>{t} <span className="text-acc">◆</span></span>)}
        </div>
      </div>
      <div className="mx-auto flex h-[2.75rem] max-w-6xl items-center justify-between px-6 font-mono text-xs text-mute">
        <span>© 2026 arcvolt.ai</span>
        <nav className="flex items-center gap-5" aria-label="Contact links">
          <a href={`mailto:${EMAIL}`} className={link} aria-label="Email us"><svg {...ic}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg><span className="hidden sm:inline">mail</span></a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link} aria-label="LinkedIn"><svg {...ic}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-3 5-3 5 0v3" /></svg><span className="hidden sm:inline">linkedin</span></a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link} aria-label="WhatsApp"><svg {...ic}><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" /><path d="M9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.2-1.6-1-1 .6a4 4 0 0 1-1.8-1.8l.6-1-1-1.6z" /></svg><span className="hidden sm:inline">whatsapp</span></a>
        </nav>
      </div>
    </footer>
  );
}