import Link from "next/link";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import type { OrvoxEvent } from "@/lib/data/types";
import { accentOf, trackLabel } from "@/lib/accent";
import { cn, formatDateRange } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";
import { EventStatusBadge } from "./event-status-badge";

function SeatMeter({ event }: { event: OrvoxEvent }) {
  const pct = Math.min(100, Math.round((event.seatsFilled / event.seatsTotal) * 100));
  const left = event.seatsTotal - event.seatsFilled;
  const full = left <= 0;
  const accent = accentOf(event.accent);
  return (
    <div className="space-y-2">
      <div className="h-1 overflow-hidden rounded-full bg-ink-100">
        <div
          className={cn("h-full rounded-full", full ? "bg-ink-400" : accent.solid)}
          style={{ width: `${full ? 100 : Math.max(6, pct)}%` }}
        />
      </div>
      <p className="font-mono text-[11px] tabular text-ink-500">
        {full ? "Full · join waitlist" : `${left} of ${event.seatsTotal} seats left`}
      </p>
    </div>
  );
}

export function EventCard({
  event,
  variant = "default",
  className,
}: {
  event: OrvoxEvent;
  variant?: "default" | "feature" | "compact";
  className?: string;
}) {
  const accent = accentOf(event.accent);
  const href = `/events/${event.slug}`;

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className={cn(
          "group flex items-center justify-between gap-4 rounded-card bg-canvas px-4 py-3.5 ring-1 ring-ink-200 transition-[box-shadow,ring-color] duration-200 hover:ring-ink-300 hover:shadow-[var(--shadow-2)]",
          className,
        )}
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight">{event.title}</p>
          <p className="mt-0.5 font-mono text-[11px] tabular text-ink-500">
            {formatDateRange(event.startDate, event.endDate)} · {event.city}
          </p>
        </div>
        <ArrowRight
          className="h-4 w-4 shrink-0 text-ink-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink-900"
          strokeWidth={1.75}
        />
      </Link>
    );
  }

  const isFeature = variant === "feature";

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col overflow-hidden p-6 transition-[transform,box-shadow,ring-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1",
        isFeature
          ? cn("rounded-feature sm:p-8", accent.soft)
          : "rounded-card bg-canvas ring-1 ring-ink-200 hover:shadow-[var(--shadow-3)] hover:ring-ink-300",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <EventStatusBadge status={event.status} deadline={event.registrationDeadline} />
        <Eyebrow items={[event.season, trackLabel[event.track]]} className={isFeature ? accent.ink : undefined} />
      </div>

      <div className={cn("mt-auto pt-10", isFeature && "pt-14")}>
        <h3
          className={cn(
            "font-bold tracking-tight",
            isFeature ? "text-3xl sm:text-4xl" : "text-xl",
          )}
        >
          {event.title}
        </h3>
        <p className={cn("mt-1 font-serif text-xl italic", isFeature ? accent.text : "text-ink-500")}>
          {event.subtitle}
        </p>

        {isFeature && (
          <p className={cn("mt-4 max-w-md text-[15px] leading-relaxed", accent.ink)}>
            {event.summary}
          </p>
        )}

        <dl className={cn("mt-5 grid gap-2 text-sm", isFeature ? accent.ink : "text-ink-600")}>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 opacity-70" strokeWidth={1.75} />
            <dd className="font-mono text-[13px] tabular">
              {formatDateRange(event.startDate, event.endDate)}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 opacity-70" strokeWidth={1.75} />
            <dd>{event.venue}</dd>
          </div>
        </dl>

        <div className="mt-6 flex items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <SeatMeter event={event} />
          </div>
          <span
            className={cn(
              "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5",
              isFeature ? "bg-ink-900 text-canvas" : "bg-ink-100 text-ink-900 group-hover:bg-ink-900 group-hover:text-canvas",
            )}
            aria-hidden
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>
      </div>
    </Link>
  );
}
