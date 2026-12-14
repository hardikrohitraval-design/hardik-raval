import { Link } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { pages, site } from "@/content/site";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be unavailable; the edition still switches for this visit.
    }
  };

  return (
    <button type="button" onClick={toggle} data-theme-toggle className="kicker inline-flex items-center gap-2 hover:underline">
      {dark ? <Sun className="size-3.5" aria-hidden="true" /> : <Moon className="size-3.5" aria-hidden="true" />}
      <span data-theme-label>{dark ? "Day edition" : "Night edition"}</span>
    </button>
  );
}

export function Masthead() {
  return (
    <header className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6">
      <div className="flex items-center justify-between border-b border-foreground pb-2">
        <span className="kicker">Vol. I — No. 1</span>
        <span className="kicker hidden sm:inline">{site.concept}</span>
        <ThemeToggle />
      </div>

      <div className="py-5 text-center sm:py-7">
        <Link to="/" className="block">
          <p className="font-display text-[clamp(2.3rem,10.5vw,7.25rem)] font-black uppercase leading-[0.9] tracking-[-0.02em]">
            {site.name}
          </p>
        </Link>
        <p className="mt-3 font-display text-sm italic tracking-[0.3em] sm:text-base">
          {site.tagline.toUpperCase()}
        </p>
      </div>

      <div className="rule-double grid grid-cols-1 items-center gap-1 border-b border-foreground py-2 text-center sm:grid-cols-[1fr_auto_1fr]">
        <span className="kicker font-medium sm:text-left">{site.edition}</span>
        <span className="kicker">{site.beats.join(" • ")}</span>
        <span className="kicker font-medium sm:text-right">{site.established}</span>
      </div>

      <nav aria-label="Sections" className="border-b border-foreground">
        <ul className="flex gap-x-6 overflow-x-auto py-3 sm:justify-center sm:gap-x-9">
          {pages.map((p) => (
            <li key={p.to} className="shrink-0">
              <Link
                to={p.to}
                activeOptions={{ exact: true }}
                className="kicker border-b-2 border-transparent pb-1 transition-colors hover:border-foreground"
                activeProps={{ className: "border-foreground! font-semibold", "aria-current": "page" }}
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
