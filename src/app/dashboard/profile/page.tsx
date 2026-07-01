import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, GraduationCap, CalendarRange } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAccount } from "@/lib/repo";

export const metadata: Metadata = { title: "Profile", robots: { index: false } };

export default async function ProfilePage() {
  const account = await getAccount();

  const facts = [
    { Icon: GraduationCap, label: "School", value: account.school },
    { Icon: MapPin, label: "City", value: account.city },
    { Icon: CalendarRange, label: "Joined", value: `Season ${account.joinedSeason.replace("S", "")}` },
  ];

  const stats = [
    { value: account.stats.events, label: "Events" },
    { value: account.stats.rounds, label: "Rounds" },
    { value: `#${account.stats.bestRank}`, label: "Best rank" },
    { value: account.stats.speakerAvg, label: "Speaker avg" },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <DashHeader
        title="Profile"
        actions={
          <Link href="/dashboard/settings" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            Edit profile
          </Link>
        }
      />

      <div className="overflow-hidden rounded-feature ring-1 ring-ink-200">
        <div className="stage-surface flex items-center gap-5 p-7 text-canvas" data-stage>
          <Avatar name={account.name} accent={account.avatarAccent} size={72} />
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{account.name}</h2>
            <p className="font-mono text-sm text-ink-400">{account.handle}</p>
          </div>
        </div>

        <div className="grid gap-5 bg-canvas p-7 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex items-start gap-3">
              <f.Icon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-ink-400" strokeWidth={1.75} />
              <div>
                <p className="eyebrow">{f.label}</p>
                <p className="mt-1 text-sm font-medium text-ink-800">{f.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section aria-label="Season stats" className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">Season stats</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-card bg-canvas p-5 ring-1 ring-ink-200">
              <div className="font-mono text-3xl font-semibold tabular leading-none tracking-tight">{s.value}</div>
              <div className="mt-2 text-[12px] text-ink-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Tracks" className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">Competing in</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="teal">Debate</Badge>
          <Badge variant="rose">Public speaking</Badge>
          <Badge variant="ghost">Op-Ed</Badge>
        </div>
      </section>
    </div>
  );
}
