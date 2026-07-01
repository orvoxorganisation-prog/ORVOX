import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Card families · white / pastel feature / stage.
 * White = the default 14r surface. Pastel = 28r feature. Stage = cinematic black.
 * Mostly flat; the winner glow is reserved for victory states only.
 */
const cardVariants = cva("relative", {
  variants: {
    surface: {
      white: "rounded-card bg-canvas ring-1 ring-ink-200",
      pastel: "rounded-feature",
      stage: "rounded-card bg-stage text-canvas",
      plain: "rounded-card bg-ink-50 ring-1 ring-ink-200",
    },
    pad: {
      none: "",
      sm: "p-5",
      md: "p-6",
      lg: "p-7 sm:p-8",
    },
    interactive: {
      true: "transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
      false: "",
    },
    glow: {
      true: "shadow-[var(--shadow-glow-winner)]",
      false: "",
    },
  },
  defaultVariants: { surface: "white", pad: "md", interactive: false, glow: false },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, surface, pad, interactive, glow, ...props }, ref) => (
    <div
      ref={ref}
      data-stage={surface === "stage" ? "" : undefined}
      className={cn(cardVariants({ surface, pad, interactive, glow }), className)}
      {...props}
    />
  ),
);
Card.displayName = "Card";
