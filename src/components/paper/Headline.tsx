import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type HeadlineProps = {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/** Editorial headline whose lines rise into place when scrolled into view. */
export function Headline({ lines, as: Tag = "h2", className }: HeadlineProps) {
  const { ref, inView } = useInView<HTMLHeadingElement>();
  return (
    <Tag
      ref={ref}
      data-reveal
      // className first: a font-size class would otherwise reset the tight line height.
      className={cn(className, "font-display font-black uppercase leading-[0.95] tracking-tight", inView && "is-in")}
    >
      {lines.map((line, i) => (
        <span key={line} className="hl-line">
          <span style={{ transitionDelay: `${i * 130}ms` }}>{line} </span>
        </span>
      ))}
    </Tag>
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-reveal className={cn("reveal", inView && "is-in", className)}>
      {children}
    </div>
  );
}

/** The small label line that sits above every section, like a newspaper section slug. */
export function SectionLabel({ label, folio }: { label: string; folio?: string }) {
  return (
    <div className="rule-heavy mb-6 flex items-center justify-between border-b border-foreground py-2">
      <span className="kicker font-medium">{label}</span>
      {folio ? <span className="kicker text-muted-foreground">Page {folio}</span> : null}
    </div>
  );
}
