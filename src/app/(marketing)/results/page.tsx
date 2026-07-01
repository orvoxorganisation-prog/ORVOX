import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { getResultSets } from "@/lib/repo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Live Results — Debate, MUN & Speaking Rounds",
  description:
    "See published standings, delegate rankings, and adjudicator feedback from every ORVOX debate, MUN, and public speaking round — live within minutes.",
  alternates: { canonical: "/results" },
};

export default async function ResultsPage() {
  const results = await getResultSets();

  return (
    <>
      <PageHeader
        eyebrow="published · scored live"
        title="Results."
        description="Standings and panel feedback from every room, the moment the round closes. No black box, no delay."
      />
      <Container className="py-12 sm:py-16">
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {results.map((r) => {
            const champ = r.standings.find((s) => s.status === "champion") ?? r.standings[0];
            return (
              <Link
                key={`${r.eventSlug}-${r.roundLabel}`}
                href={`/results/${r.eventSlug}`}
                data-reveal
                className="group flex h-full flex-col rounded-card bg-canvas p-6 ring-1 ring-ink-200 transition-[transform,box-shadow,ring-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-3)] hover:ring-ink-300"
              >
                <Eyebrow items={[r.season, r.roundLabel]} />
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{r.eventTitle}</h3>
                <p className="mt-2 line-clamp-2 text-[13.5px] italic leading-relaxed text-ink-500">
                  “{r.motion}”
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-yellow text-ink-900">
                      <Trophy className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    <span className="font-medium">{champ.team}</span>
                  </div>
                  <span className="font-mono text-[11px] tabular text-ink-400">{formatDate(r.decidedAt)}</span>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-ink-600 transition-colors group-hover:text-ink-900">
                  View results
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
                </div>
              </Link>
            );
          })}
        </Reveal>
      </Container>
    </>
  );
}
