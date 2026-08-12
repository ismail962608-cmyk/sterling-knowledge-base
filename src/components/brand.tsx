import { cn } from "@/lib/utils";

const DOTS = [
  { x: 6, y: 26, r: 3.2, c: "var(--brand-purple)", o: 0.85 },
  { x: 13, y: 18, r: 4.2, c: "var(--brand-purple)", o: 1 },
  { x: 22, y: 12, r: 5, c: "var(--brand-coral)", o: 1 },
  { x: 32, y: 9, r: 5.6, c: "var(--brand-coral)", o: 1 },
  { x: 42, y: 12, r: 5, c: "var(--brand-orange)", o: 1 },
  { x: 49, y: 19, r: 4, c: "var(--brand-orange)", o: 0.95 },
  { x: 47, y: 30, r: 3.4, c: "var(--brand-orange)", o: 0.8 },
  { x: 37, y: 34, r: 4.6, c: "var(--brand-coral)", o: 0.9 },
  { x: 26, y: 33, r: 4, c: "var(--brand-purple)", o: 0.85 },
  { x: 17, y: 34, r: 3, c: "var(--brand-purple)", o: 0.6 },
  { x: 31, y: 22, r: 3, c: "var(--brand-orange)", o: 0.75 },
];

export function BrandMark({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 56 44" className={cn("h-9 w-11", className)} role="img" aria-label="Sterling">
      {DOTS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} opacity={d.o} />
      ))}
    </svg>
  );
}

export function BrandLockup({
  className,
  subtitle = "Knowledge Base",
  invert = false,
}: {
  className?: string | undefined;
  subtitle?: string | undefined;
  invert?: boolean | undefined;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <BrandMark />
      <div className="leading-none">
        <div
          className={cn(
            "font-display text-xl font-semibold tracking-tight",
            invert ? "text-sidebar-foreground" : "text-foreground",
          )}
        >
          Sterling
        </div>
        <div
          className={cn(
            "mt-1 text-[11px] font-medium uppercase tracking-[0.18em]",
            invert ? "text-sidebar-foreground/60" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
}
