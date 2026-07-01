import { Trophy } from "lucide-react";
import type { Standing } from "@/lib/data/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function StatusBadge({ status }: { status: Standing["status"] }) {
  if (status === "champion") return <Badge variant="yellow" size="sm">Champion</Badge>;
  if (status === "advanced") return <Badge variant="success" size="sm">Advanced</Badge>;
  return <Badge variant="muted" size="sm">Eliminated</Badge>;
}

/** Results standings — rank, team, score. Champion row carries the winner glow. */
export function StandingsTable({ standings }: { standings: Standing[] }) {
  return (
    <div className="overflow-hidden rounded-feature ring-1 ring-ink-200">
      {/* Header */}
      <div className="hidden grid-cols-[3rem_1fr_8rem_5rem] gap-4 border-b border-ink-200 bg-ink-50 px-5 py-3 sm:grid">
        <span className="eyebrow">Rank</span>
        <span className="eyebrow">Participant / Team</span>
        <span className="eyebrow text-right sm:text-left">Status</span>
        <span className="eyebrow text-right">Score</span>
      </div>

      <ul className="divide-y divide-ink-100">
        {standings.map((s) => {
          const champ = s.status === "champion";
          return (
            <li
              key={s.rank}
              className={cn(
                "grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 px-5 py-4 sm:grid-cols-[3rem_1fr_8rem_5rem]",
                champ && "bg-yellow-soft/60",
              )}
            >
              <div className="flex items-center">
                {champ ? (
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-yellow text-ink-900 shadow-[var(--shadow-glow-winner)]">
                    <Trophy className="h-4 w-4" strokeWidth={2} />
                  </span>
                ) : (
                  <span className="font-mono text-lg font-semibold tabular text-ink-400">
                    {s.rank}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate font-semibold tracking-tight">{s.team}</p>
                <p className="truncate text-[13px] text-ink-500">
                  {s.members.join(" · ")} — {s.school}
                </p>
                <div className="mt-2 sm:hidden">
                  <StatusBadge status={s.status} />
                </div>
              </div>

              <div className="hidden sm:block">
                <StatusBadge status={s.status} />
              </div>

              <div className="text-right">
                <span className="font-mono text-xl font-semibold tabular [font-feature-settings:'tnum','zero']">
                  {s.score}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
