import type { Metadata } from "next";
import { MessageSquareQuote } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { getJudgeProfile } from "@/lib/repo";

export const metadata: Metadata = { title: "Feedback history", robots: { index: false } };

/** Written feedback the judge has filed (demo content keyed to submitted rounds). */
const filed = [
  {
    round: "Round 1 · Room 3",
    team: "Team Alpha",
    text: "Strong arguments and well-structured points. Excellent use of evidence on the comparative. Work on rebuttal clarity — weigh the clash before you answer it.",
  },
  {
    round: "Round 1 · Room 3",
    team: "Team Echo",
    text: "Clean delivery and confident engagement. The framing arrived a beat too late to win the clash; lead with it next time.",
  },
];

export default async function FeedbackHistoryPage() {
  const judge = await getJudgeProfile();

  return (
    <div className="mx-auto max-w-3xl">
      <DashHeader
        title="Feedback history"
        description="Everything you've written back to competitors. Specific notes travel."
      />

      <ul className="space-y-4">
        {filed.map((f, i) => (
          <li key={i} className="rounded-card bg-canvas p-6 ring-1 ring-ink-200">
            <div className="flex items-center gap-2">
              <MessageSquareQuote className="h-4 w-4 text-teal-deep" strokeWidth={1.75} />
              <p className="text-sm font-semibold tracking-tight">{f.team}</p>
              <span className="font-mono text-[11px] uppercase tracking-wide text-ink-400">· {f.round}</span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{f.text}</p>
            <p className="mt-3 text-[12px] text-ink-400">by {judge.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
