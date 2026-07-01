import { cn, initials } from "@/lib/utils";
import type { Accent } from "@/lib/data/types";

const accentRing: Record<Accent, string> = {
  yellow: "bg-yellow text-ink-900",
  teal: "bg-teal text-canvas",
  rose: "bg-rose-deep text-canvas",
  stage: "bg-ink-900 text-canvas",
};

/** Initials avatar — flat brand fill, mono monogram. */
export function Avatar({
  name,
  accent = "stage",
  size = 40,
  className,
}: {
  name: string;
  accent?: Accent;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-mono font-medium",
        accentRing[accent],
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}
