import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getAccount, getResultSets } from "@/lib/repo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Results", robots: { index: false } };

export default async function DashboardResultsPage() {
  const [account, allResults] = await Promise.all([getAccount(), getResultSets()]);
  const registeredSlugs = new Set(account.registrations.map((r) => r.eventSlug));
  const myResults = allResults.filter((r) => registeredSlugs.has(r.eventSlug));

  const speakerStats = [
    { value: account.stats.rounds, label: "Rounds spoken" },
    { value: `#${account.stats.bestRank}`, label: "Best rank" },
    { value: account.stats.speakerAvg, label: "Speaker average" },
    { value: account.stats.events, label: "Events" },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <DashHeader title="Results" description="Standings and feedback from the rooms you competed in." />

      {/* Speaker stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {speakerStats.map((s) => (
          <div key={s.label} className="rounded-card bg-canvas p-5 ring-1 ring-ink-200">
            <div className="font-mono text-2xl font-semibold tabular leading-none">{s.value}</div>
            <div className="mt-1.5 text-[12px] text-ink-500">{s.label}</div>
          </div>
        ))}
      </div>

      <section aria-label="Published results" className="mt-10">
        <Eyebrow>Published</Eyebrow>
        <ul className="mt-4 space-y-3">
          {myResults.map((r) => {
            const champ = r.standings.find((s) => s.status === "champion") ?? r.standings[0];
            return (
              <li key={`${r.eventSlug}-${r.roundLabel}`}>
                <Link
                  href={`/results/${r.eventSlug}`}
                  className="group flex items-center justify-between gap-4 rounded-card bg-canvas p-5 ring-1 ring-ink-200 transition-[box-shadow,ring-color] hover:shadow-[var(--shadow-2)] hover:ring-ink-300"
                >
                  <div className="min-w-0">
                    <h3 className="font-semibold tracking-tight">{r.eventTitle}</h3>
                    <p className="mt-0.5 font-mono text-[12px] uppercase tracking-wide text-ink-500">
                      {r.roundLabel} · {formatDate(r.decidedAt)}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-600">
                      <Trophy className="h-3.5 w-3.5 text-yellow-deep" strokeWidth={2} />
                      {champ.team} took it
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-900" strokeWidth={1.75} />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
