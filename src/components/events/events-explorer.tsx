"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SearchX } from "lucide-react";
import type { OrvoxEvent, Track } from "@/lib/data/types";
import { EventCard } from "./event-card";
import { trackLabel } from "@/lib/accent";
import { cn } from "@/lib/utils";

type TrackFilter = Track | "all";

const filters: { value: TrackFilter; label: string }[] = [
  { value: "all", label: "All tracks" },
  { value: "debate", label: trackLabel.debate },
  { value: "speaking", label: trackLabel.speaking },
  { value: "pitch", label: trackLabel.pitch },
  { value: "oped", label: trackLabel.oped },
];

export function EventsExplorer({
  events,
  initialTrack = "all",
}: {
  events: OrvoxEvent[];
  initialTrack?: TrackFilter;
}) {
  const [track, setTrack] = React.useState<TrackFilter>(initialTrack);
  const reduce = useReducedMotion();

  const visible = React.useMemo(
    () => (track === "all" ? events : events.filter((e) => e.track === track)),
    [events, track],
  );

  return (
    <div>
      {/* Filter rail */}
      <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1">
        {filters.map((f) => {
          const active = track === f.value;
          const count =
            f.value === "all" ? events.length : events.filter((e) => e.track === f.value).length;
          return (
            <button
              key={f.value}
              type="button"
              onClick={() => setTrack(f.value)}
              aria-pressed={active}
              className={cn(
                "press inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150",
                active
                  ? "bg-ink-900 text-canvas"
                  : "bg-ink-100 text-ink-600 hover:bg-ink-200 hover:text-ink-900",
              )}
            >
              {f.label}
              <span className={cn("font-mono text-[11px] tabular", active ? "text-ink-400" : "text-ink-400")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <motion.div
          layout={!reduce}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((event) => (
              <motion.div
                key={event.id}
                layout={!reduce}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                <EventCard event={event} className="h-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-8 flex flex-col items-center justify-center rounded-card border border-dashed border-ink-200 bg-ink-50 py-20 text-center">
          <SearchX className="h-7 w-7 text-ink-300" strokeWidth={1.5} />
          <p className="mt-4 text-sm font-medium text-ink-700">No events in this track yet</p>
          <p className="mt-1 text-sm text-ink-500">Check another track, or come back next season.</p>
        </div>
      )}
    </div>
  );
}
