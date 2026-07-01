import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Reusable FAQ block — native <details>/<summary> so every answer sits in the
 * DOM (crawlable, no JS required) while still collapsing for a tidy UI.
 * Pair with <FaqJsonLd items={items} /> from "@/components/seo/json-ld".
 */
export function Faq({
  items,
  theme = "light",
  className,
}: {
  items: FaqItem[];
  theme?: "light" | "dark";
  className?: string;
}) {
  const dark = theme === "dark";
  return (
    <div className={cn("divide-y", dark ? "divide-white/10" : "divide-ink-200", className)}>
      {items.map((item) => (
        <details key={item.question} className="group py-5 first:pt-0 last:pb-0">
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold tracking-tight [&::-webkit-details-marker]:hidden",
              dark ? "text-canvas" : "text-ink-900",
            )}
          >
            {item.question}
            <Plus
              className={cn("h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-45", dark ? "text-ink-400" : "text-ink-400")}
              strokeWidth={1.75}
            />
          </summary>
          <p className={cn("mt-3 max-w-2xl text-[14.5px] leading-relaxed", dark ? "text-ink-400" : "text-ink-600")}>
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
