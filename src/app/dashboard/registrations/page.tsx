import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAccount, getEvents } from "@/lib/repo";
import { accentOf, trackLabel } from "@/lib/accent";
import { cn, formatDate, formatTime } from "@/lib/utils";

export const metadata: Metadata = { title: "My registrations", robots: { index: false } };

export default async function RegistrationsPage() {
  const [account, events] = await Promise.all([getAccount(), getEvents()]);
  const rows = account.registrations
    .map((reg) => ({ reg, event: events.find((e) => e.slug === reg.eventSlug) }))
    .filter((r): r is { reg: (typeof account.registrations)[number]; event: NonNullable<typeof r.event> } => Boolean(r.event));

  return (
    <div className="mx-auto max-w-4xl">
      <DashHeader
        title="My registrations"
        description="Every seat you've locked this season, with your next round up front."
      />

      <ul className="space-y-3">
        {rows.map(({ reg, event }) => {
          const accent = accentOf(event.accent);
          return (
            <li key={reg.eventSlug} className="overflow-hidden rounded-card bg-canvas ring-1 ring-ink-200">
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className={cn("mt-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold uppercase", accent.soft, accent.ink)} aria-hidden>
                    {trackLabel[event.track].slice(0, 2)}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold tracking-tight">{event.title}</h3>
                      <Badge variant={reg.status === "confirmed" ? "success" : "warning"} size="sm">
                        {reg.status === "confirmed" ? "Confirmed" : "Waitlist"}
                      </Badge>
                    </div>
                    <p className="mt-1 font-mono text-[12px] uppercase tracking-wide text-ink-500">
                      {event.season} · {trackLabel[event.track]} · registered {formatDate(reg.registeredAt)}
                    </p>
                    {reg.nextRound && (
                      <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-600">
                        <Clock className="h-3.5 w-3.5 text-ink-400" strokeWidth={1.75} />
                        Next: <span className="font-medium text-ink-800">{reg.nextRound.label}</span>
                        <span className="font-mono tabular text-ink-500">
                          · {formatDate(reg.nextRound.date)}, {formatTime(reg.nextRound.date)}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
                <Link
                  href={`/events/${event.slug}`}
                  className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "shrink-0 self-start sm:self-auto")}
                >
                  View
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
