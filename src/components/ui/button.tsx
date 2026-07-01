import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Pill is the signature — every button is fully rounded.
 * Press feedback (scale 0.97) gives the interface instant responsiveness.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none " +
    "transition-[transform,background-color,color,box-shadow,border-color] duration-150 ease-[cubic-bezier(0.25,1,0.5,1)] " +
    "active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 " +
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-ink-900 text-canvas hover:bg-ink-800",
        yellow: "bg-yellow text-ink-900 hover:bg-yellow-deep",
        teal: "bg-teal text-canvas hover:bg-teal-deep",
        ghost:
          "bg-transparent text-ink-900 ring-1 ring-inset ring-ink-300 hover:bg-ink-100 hover:ring-ink-400",
        light: "bg-canvas text-ink-900 hover:bg-ink-100",
        ghostDark:
          "bg-transparent text-canvas ring-1 ring-inset ring-ink-700 hover:bg-ink-800/60 hover:ring-ink-600",
        link: "text-ink-900 underline-offset-4 hover:underline px-0 active:scale-100",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-7 text-[15px]",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
