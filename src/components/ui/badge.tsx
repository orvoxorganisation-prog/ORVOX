import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Chips & status badges — pills, dot-separated, broadcast energy. */
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap leading-none",
  {
    variants: {
      variant: {
        solid: "bg-ink-900 text-canvas",
        yellow: "bg-yellow text-ink-900",
        teal: "bg-teal-soft text-teal-ink",
        rose: "bg-rose-soft text-rose-ink",
        ghost: "ring-1 ring-inset ring-ink-300 text-ink-700",
        ghostDark: "ring-1 ring-inset ring-ink-700 text-ink-200",
        success: "bg-success text-canvas",
        danger: "bg-danger text-canvas",
        warning: "bg-warning text-ink-900",
        muted: "bg-ink-100 text-ink-600",
      },
      size: {
        sm: "h-6 px-2.5 text-[11px]",
        md: "h-7 px-3 text-xs",
      },
    },
    defaultVariants: { variant: "muted", size: "md" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}

/** On-air badge — black pill, pulsing live dot. */
export function LiveBadge({ className, children = "Live now" }: { className?: string; children?: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-2 rounded-full bg-ink-900 px-3 text-xs font-medium text-canvas",
        className,
      )}
    >
      <span className="motion-safe-only inline-block h-1.5 w-1.5 rounded-full bg-live" style={{ animation: "var(--animate-live-pulse)" }} />
      <span className="uppercase tracking-wide">{children}</span>
    </span>
  );
}
