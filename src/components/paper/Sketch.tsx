import { cn } from "@/lib/utils";

type Kind = "resistor" | "led" | "dimension" | "chip";

/** Small technical drawings used as margin notes around the stories. */
export function Sketch({ kind, className }: { kind: Kind; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 120 40" aria-hidden="true" className={cn("h-8 w-24 text-foreground/55", className)}>
      {kind === "resistor" && (
        <path {...common} d="M2 20h28l5-10 10 20 10-20 10 20 10-20 10 20 5-10h28" />
      )}
      {kind === "led" && (
        <g {...common}>
          <path d="M2 20h42M76 20h42M44 6v28l26-14zM72 6v28" />
          <path d="M80 8l10-7M86 14l10-7M90 1h-5M90 1v5M96 7h-5M96 7v5" />
        </g>
      )}
      {kind === "dimension" && (
        <g {...common}>
          <path d="M6 6v28M114 6v28M6 20h108M6 20l8-5M6 20l8 5M114 20l-8-5M114 20l-8 5" />
          <path d="M40 30h40" strokeDasharray="3 4" />
        </g>
      )}
      {kind === "chip" && (
        <g {...common}>
          <rect x="34" y="8" width="52" height="24" />
          <path d="M44 8V2M56 8V2M68 8V2M80 8V2M44 32v6M56 32v6M68 32v6M80 32v6M2 20h32M86 20h32" />
          <circle cx="41" cy="15" r="2" />
        </g>
      )}
    </svg>
  );
}
