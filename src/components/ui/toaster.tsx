"use client";

import { Toaster as Sonner } from "sonner";

/** Brand-tuned toast surface. Crisp, flat, pill-radius, mono meta. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      gap={10}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-card !border !border-ink-200 !bg-canvas !shadow-[0_8px_24px_-8px_rgba(14,15,18,0.12)] !font-sans !text-ink-900",
          title: "!text-sm !font-semibold !tracking-tight",
          description: "!text-[13px] !text-ink-500",
          actionButton: "!rounded-full !bg-ink-900 !text-canvas !text-xs !font-medium",
          cancelButton: "!rounded-full !bg-ink-100 !text-ink-600 !text-xs",
          success: "!text-success",
          error: "!text-danger",
        },
      }}
    />
  );
}
