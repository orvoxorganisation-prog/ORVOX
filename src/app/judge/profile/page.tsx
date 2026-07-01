import type { Metadata } from "next";
import { BadgeCheck, Gavel, Star } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { Avatar } from "@/components/ui/avatar";
import { getJudgeProfile } from "@/lib/repo";

export const metadata: Metadata = { title: "Judge profile", robots: { index: false } };

export default async function JudgeProfilePage() {
  const judge = await getJudgeProfile();

  const stats = [
    { Icon: Gavel, value: judge.roundsJudged, label: "Rounds judged" },
    { Icon: Star, value: "4.9", label: "Competitor rating" },
    { Icon: BadgeCheck, value: "National", label: "Accreditation" },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <DashHeader title="Profile" />

      <div className="overflow-hidden rounded-feature ring-1 ring-ink-200">
        <div className="stage-surface flex items-center gap-5 p-7 text-canvas" data-stage>
          <Avatar name={judge.name} accent="teal" size={72} />
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{judge.name}</h2>
            <p className="font-mono text-sm text-ink-400">{judge.handle}</p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] text-teal">
              <BadgeCheck className="h-4 w-4" strokeWidth={2} /> {judge.accreditation}
            </p>
          </div>
        </div>

        <div className="grid gap-5 bg-canvas p-7 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-100 text-ink-700">
                <s.Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
              </span>
              <div>
                <div className="font-mono text-xl font-semibold tabular leading-none">{s.value}</div>
                <div className="mt-1 text-[12px] text-ink-500">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-ink-500">
        You adjudicate on the ORVOX four-band rubric: content, style, strategy, and overall
        impact. Calibrate with your panel before round one, and keep written feedback specific —
        it's the part competitors remember.
      </p>
    </div>
  );
}
