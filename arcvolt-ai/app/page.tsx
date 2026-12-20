import Experience from "@/components/Experience";
import ThemeToggle from "@/components/ThemeToggle";
import AuthButton from "@/components/AuthButton";
import Footer from "@/components/Footer";
import ArcDock from "@/components/ArcDock";
function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0d1117" />
      <path d="M14 42 A18 18 0 0 1 50 42" fill="none" stroke="#58a6ff" strokeWidth="6" strokeLinecap="round" />
      <rect x="25" y="48" width="14" height="5" rx="2.5" fill="#3fb950" />
    </svg>
  );
}
export default function Home() {
  return (<>
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <span className="flex items-center gap-2 font-mono font-bold"><Logo />arcvolt<span className="text-acc">.ai</span></span>
        <div className="flex items-center gap-3"><AuthButton /><ThemeToggle /></div>
      </div>
    </header>
    <main><Experience /></main>
    <Footer />
    <ArcDock />
  </>);
}