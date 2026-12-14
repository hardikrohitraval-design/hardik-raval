import { cn } from "@/lib/utils";

function gearPath(teeth: number, outer: number, root: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const corners: [number, number][] = [
      [a - step * 0.27, root],
      [a - step * 0.15, outer],
      [a + step * 0.15, outer],
      [a + step * 0.27, root],
    ];
    for (const [ang, r] of corners) {
      pts.push(`${(Math.cos(ang) * r).toFixed(2)},${(Math.sin(ang) * r).toFixed(2)}`);
    }
  }
  return `M${pts.join("L")}Z`;
}

type GearProps = {
  teeth?: number;
  /** Seconds per full turn. */
  duration?: number;
  reverse?: boolean;
  className?: string;
};

/** A line-drawn gear that genuinely rotates. Decorative only. */
export function Gear({ teeth = 12, duration = 18, reverse = false, className }: GearProps) {
  const spokes = Array.from({ length: 6 }, (_, i) => i * 60);
  return (
    <svg viewBox="-52 -52 104 104" aria-hidden="true" className={cn("overflow-visible", className)}>
      <g
        className="gear-spin"
        data-gear
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d={gearPath(teeth, 50, 40)} />
        <circle r="30" />
        <circle r="9" />
        {spokes.map((deg) => (
          <line key={deg} x1="0" y1="-9" x2="0" y2="-30" transform={`rotate(${deg})`} />
        ))}
      </g>
    </svg>
  );
}

/** Section separator: fine rules with a small meshing gear train in the middle. */
export function GearDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-4 py-10", className)}>
      <span className="h-px flex-1 bg-foreground" />
      <span className="flex items-center text-foreground">
        <Gear teeth={8} duration={12} reverse className="-mr-[5px] mt-4 size-7" />
        <Gear teeth={12} duration={18} className="size-11" />
        <Gear teeth={8} duration={12} reverse className="-ml-[5px] mb-4 size-7" />
      </span>
      <span className="h-px flex-1 bg-foreground" />
    </div>
  );
}

/** Gears in the page margins, shown only where the margins are wide enough. */
export function MarginGears() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden text-foreground/25 min-[1440px]:block">
      <div className="absolute left-5 top-[22%]">
        <Gear teeth={14} duration={28} className="size-20" />
        <Gear teeth={8} duration={16} reverse className="absolute left-[4.4rem] top-[3.6rem] size-11" />
      </div>
      <div className="absolute bottom-[16%] right-5">
        <Gear teeth={12} duration={24} reverse className="size-16" />
        <Gear teeth={9} duration={18} className="absolute -left-[2.3rem] -top-[1.9rem] size-12" />
      </div>
    </div>
  );
}
