import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Check } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getJudgeProfile } from "@/lib/repo";
import { cn, formatTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Assigned rounds", robots: { index: false } };

export default async function JudgeRoundsPage() {
  const judge = await getJudgeProfile();
  const toScore = judge.rounds.filter((r) => r.status !== "submitted");
  const done = judge.rounds.filter((r) => r.status === "submitted");

  return (
    <div className="mx-auto max-w-4xl">
      <DashHeader
        title={`Welcome, ${judge.name.split(" ")[0]}.`}
        description="Your rooms for today. Score them in order; motions are already released."
      />

      <section aria-label="To score">
        <div className="flex items-center justify-between">
          <Eyebrow>To score · {toScore.length}</Eyebrow>
        </div>
        <ul className="mt-4 space-y-3">
          {toScore.map((round) => (
            <li
              key={round.id}
              className="flex flex-col gap-4 rounded-card bg-canvas p-5 ring-1 ring-ink-200 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold tracking-tight">{round.roundLabel}</h3>
                  {round.status === "scoring" ? (
                    <Badge variant="warning" size="sm">In progress</Badge>
                  ) : (
                    <Badge variant="ghost" size="sm">Assigned</Badge>
                  )}
                </div>
                <p className="mt-1 text-sm text-ink-700">
                  {round.teamA.name} <span className="text-ink-400">vs</span> {round.teamB.name}
                </p>
                <p className="mt-1 line-clamp-1 text-[13px] italic text-ink-500">“{round.motion}”</p>
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-ink-400">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.75} /> {round.eventTitle} · {formatTime(round.startsAt)}
                </p>
              </div>
              <Link
                href={`/judge/evaluate/${round.id}`}
                className={cn(buttonVariants({ variant: "primary", size: "sm" }), "group shrink-0 self-start sm:self-auto")}
              >
                {round.status === "scoring" ? "Continue" : "Score now"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {done.length > 0 && (
        <section aria-label="Submitted" className="mt-10">
          <Eyebrow>Submitted · {done.length}</Eyebrow>
          <ul className="mt-4 space-y-3">
            {done.map((round) => (
              <li
                key={round.id}
                className="flex items-center justify-between gap-4 rounded-card bg-ink-50 p-5 ring-1 ring-ink-100"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold tracking-tight text-ink-700">{round.roundLabel}</h3>
                    <Badge variant="success" size="sm">
                      <Check className="h-3 w-3" strokeWidth={3} /> Submitted
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-ink-500">
                    {round.teamA.name} vs {round.teamB.name}
                  </p>
                </div>
                <Link
                  href={`/judge/evaluate/${round.id}`}
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  View
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
