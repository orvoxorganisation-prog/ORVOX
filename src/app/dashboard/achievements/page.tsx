import type { Metadata } from "next";
import { Trophy, Lock, Mic, Award, PenLine } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { getAccount } from "@/lib/repo";
import { accentOf } from "@/lib/accent";
import { cn, formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Achievements", robots: { index: false } };

const iconFor: Record<string, typeof Trophy> = {
  ach_first: Mic,
  ach_quarter: Trophy,
  ach_speaker: Award,
  ach_byline: PenLine,
  ach_finalist: Trophy,
  ach_champion: Trophy,
};

export default async function AchievementsPage() {
  const account = await getAccount();
  const earned = account.achievements.filter((a) => a.earned).length;

  return (
    <div className="mx-auto max-w-4xl">
      <DashHeader
        title="Achievements"
        description={`${earned} of ${account.achievements.length} unlocked. Keep arguing.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {account.achievements.map((a) => {
          const accent = accentOf(a.accent);
          const Icon = iconFor[a.id] ?? Award;
          return (
            <div
              key={a.id}
              className={cn(
                "rounded-card p-6 ring-1 transition-shadow",
                a.earned
                  ? cn("bg-canvas ring-ink-200", a.accent === "yellow" && "shadow-[var(--shadow-glow-winner)]")
                  : "bg-ink-50 ring-ink-100",
              )}
            >
              <span
                className={cn(
                  "inline-flex h-12 w-12 items-center justify-center rounded-full",
                  a.earned ? accent.solid : "bg-ink-200 text-ink-400",
                )}
              >
                {a.earned ? <Icon className="h-5.5 w-5.5" strokeWidth={1.75} /> : <Lock className="h-5 w-5" strokeWidth={1.75} />}
              </span>
              <h3 className={cn("mt-5 text-lg font-semibold tracking-tight", !a.earned && "text-ink-400")}>
                {a.title}
              </h3>
              <p className={cn("mt-1 text-[13.5px] leading-relaxed", a.earned ? "text-ink-500" : "text-ink-400")}>
                {a.detail}
              </p>
              {a.earned && a.date && (
                <p className="mt-3 font-mono text-[11px] tabular text-ink-400">{formatDate(a.date)}</p>
              )}
              {!a.earned && (
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wide text-ink-400">Locked</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
