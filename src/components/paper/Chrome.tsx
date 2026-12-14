import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { pages, site } from "@/content/site";
import { Gear } from "./Gear";

/** Mechanical clock shown while the page first loads; fades away by itself. */
export function PressLoader() {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <div aria-hidden="true" className="press-loader fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background">
      <div className="relative">
        <svg viewBox="-60 -60 120 120" className="size-32 text-foreground">
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            <circle r="54" strokeWidth="2" />
            <circle r="49" strokeWidth="0.75" />
            {ticks.map((deg) => (
              <line key={deg} x1="0" y1="-48" x2="0" y2={deg % 90 === 0 ? -39 : -43} strokeWidth={deg % 90 === 0 ? 2.5 : 1.25} transform={`rotate(${deg})`} />
            ))}
            <line className="clock-hand-slow" x1="0" y1="5" x2="0" y2="-24" strokeWidth="3" />
            <line className="clock-hand" x1="0" y1="7" x2="0" y2="-38" strokeWidth="1.75" />
          </g>
          <circle r="3" fill="currentColor" />
        </svg>
        <Gear teeth={10} duration={5} className="absolute -bottom-3 -left-6 size-10 text-foreground" />
        <Gear teeth={8} duration={4} reverse className="absolute -right-5 -top-2 size-8 text-foreground" />
      </div>
      <p className="font-display text-2xl font-black uppercase tracking-tight">{site.name}</p>
      <p className="kicker text-muted-foreground">Setting the type…</p>
    </div>
  );
}

/** Turn-the-page links at the foot of every page. */
export function PageTurner() {
  const { pathname } = useLocation();
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const index = pages.findIndex((p) => p.to === clean);
  if (index === -1) return null;
  const prev = pages[index - 1];
  const next = pages[index + 1];

  return (
    <nav aria-label="Turn the page" className="rule-double mt-16 grid grid-cols-2 gap-4 border-b border-foreground py-5">
      <div>
        {prev ? (
          <Link to={prev.to} className="group inline-flex items-center gap-3">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span>
              <span className="kicker block text-muted-foreground">Turn back · {prev.folio}</span>
              <span className="font-display text-lg font-bold sm:text-xl">{prev.label}</span>
            </span>
          </Link>
        ) : null}
      </div>
      <div className="text-right">
        {next ? (
          <Link to={next.to} className="group inline-flex items-center gap-3 text-right">
            <span>
              <span className="kicker block text-muted-foreground">Turn the page · {next.folio}</span>
              <span className="font-display text-lg font-bold sm:text-xl">{next.label}</span>
            </span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      data-back-to-top
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 right-5 z-30 grid size-11 place-items-center border border-foreground bg-background text-foreground transition-all duration-300 hover:bg-foreground hover:text-background ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="size-4" aria-hidden="true" />
    </button>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-4 pb-10 sm:px-6">
      <div className="rule-heavy pt-8 text-center">
        <div className="mb-5 flex justify-center text-foreground">
          <Gear teeth={8} duration={12} reverse className="-mr-[4px] mt-3 size-6" />
          <Gear teeth={12} duration={18} className="size-9" />
        </div>
        <p className="font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">{site.name}</p>
        <p className="mx-auto mt-4 max-w-xl font-display text-lg italic sm:text-xl">“{site.quote}”</p>
        <p className="kicker mt-5 font-medium">{site.tagline}</p>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-foreground pt-3">
        <span className="kicker text-muted-foreground">{site.edition} · {site.established}</span>
        <span className="kicker text-muted-foreground">Written and made by {site.author}</span>
      </div>
    </footer>
  );
}
