import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarClock,
  Megaphone,
  Medal,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Clock,
  Calendar,
  Bell,
  MessageSquare,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAccount, getEvents } from "@/lib/repo";
import { accentOf, trackLabel } from "@/lib/accent";
import { cn, formatDate, formatDateRange, formatTime } from "@/lib/utils";
import type { AnnouncementType } from "@/lib/data/types";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

const announcementIcon: Record<AnnouncementType, typeof Bell> = {
  schedule: CalendarClock,
  result: Medal,
  reminder: Bell,
  feedback: MessageSquare,
};

export default async function DashboardPage() {
  const [account, events] = await Promise.all([getAccount(), getEvents()]);
  const firstName = account.name.split(" ")[0];

  const nextReg = account.registrations[0];
  const nextEvent = nextReg ? events.find((e) => e.slug === nextReg.eventSlug) : undefined;
  const accent = nextEvent ? accentOf(nextEvent.accent) : accentOf("teal");

  const stats = [
    { Icon: CalendarClock, value: account.registrations.length, label: "Events registered", href: "/dashboard/registrations" },
    { Icon: Megaphone, value: account.announcements.length, label: "New updates", href: "#announcements" },
    { Icon: Medal, value: `#${account.stats.bestRank}`, label: "Best rank this season", href: "/dashboard/results" },
  ];

  const quickLinks = [
    { label: "Browse events", href: "/events" },
    { label: "Resources", href: "/dashboard/resources" },
    { label: "Results", href: "/dashboard/results" },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {/* Greeting */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome back, {firstName}.
        </h1>
        <p className="mt-2 text-[15px] text-ink-500">Here's what's happening this season.</p>
      </div>

      {/* Stat cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group flex items-center gap-4 rounded-card bg-canvas p-5 ring-1 ring-ink-200 transition-[box-shadow,ring-color] duration-200 hover:shadow-[var(--shadow-2)] hover:ring-ink-300"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-700">
              <stat.Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <div className="font-mono text-2xl font-semibold tabular leading-none">{stat.value}</div>
              <div className="mt-1 text-[12px] text-ink-500">{stat.label}</div>
            </div>
            <ArrowUpRight className="ml-auto h-4 w-4 text-ink-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" strokeWidth={1.75} />
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Next event */}
        <section aria-label="Your next event">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">My next event</h2>
          {nextEvent && nextReg ? (
            <div className="mt-4 overflow-hidden rounded-feature ring-1 ring-ink-200">
              <div className={cn("flex items-center justify-between p-6", accent.soft, nextEvent.accent === "stage" && "text-canvas")}>
                <div>
                  <Eyebrow className={nextEvent.accent === "stage" ? "text-ink-400" : accent.ink}>
                    {nextEvent.season} · {trackLabel[nextEvent.track]}
                  </Eyebrow>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight">{nextEvent.title}</h3>
                  <p className={cn("font-serif text-lg italic", nextEvent.accent === "stage" ? "text-yellow" : accent.text)}>
                    {nextEvent.subtitle}
                  </p>
                </div>
                <Badge variant="solid" size="sm">Confirmed</Badge>
              </div>

              <div className="space-y-4 bg-canvas p-6">
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-sm text-ink-600">
                    <Calendar className="h-4 w-4 text-ink-400" strokeWidth={1.75} />
                    <dd className="font-mono text-[13px] tabular">{formatDateRange(nextEvent.startDate, nextEvent.endDate)}</dd>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-ink-600">
                    <MapPin className="h-4 w-4 text-ink-400" strokeWidth={1.75} />
                    <dd>{nextEvent.mode}</dd>
                  </div>
                  {nextReg.nextRound && (
                    <div className="flex items-center gap-2 text-sm text-ink-600 sm:col-span-2">
                      <Clock className="h-4 w-4 text-ink-400" strokeWidth={1.75} />
                      <dd>
                        <span className="font-medium text-ink-800">{nextReg.nextRound.label}</span>
                        <span className="font-mono text-[13px] tabular text-ink-500">
                          {" "}· {formatDate(nextReg.nextRound.date)}, {formatTime(nextReg.nextRound.date)}
                        </span>
                      </dd>
                    </div>
                  )}
                </dl>
                <Link href={`/events/${nextEvent.slug}`} className={cn(buttonVariants({ variant: "primary", size: "md" }), "group")}>
                  View details
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          ) : (
            <p className="mt-4 rounded-card bg-canvas p-6 text-sm text-ink-500 ring-1 ring-ink-200">
              No upcoming events yet. <Link href="/events" className="font-medium text-ink-900 underline-offset-4 hover:underline">Browse the slate.</Link>
            </p>
          )}
        </section>

        {/* Announcements */}
        <section id="announcements" aria-label="Announcements" className="scroll-mt-24">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">Recent updates</h2>
          <ul className="mt-4 space-y-2">
            {account.announcements.map((a) => {
              const Icon = announcementIcon[a.type];
              return (
                <li key={a.id}>
                  <Link
                    href={a.href ?? "#"}
                    className="group flex gap-3 rounded-card bg-canvas p-4 ring-1 ring-ink-200 transition-colors hover:bg-ink-50"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-700">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug tracking-tight">{a.title}</p>
                      <p className="mt-0.5 line-clamp-2 text-[13px] leading-relaxed text-ink-500">{a.body}</p>
                      <p className="mt-1 font-mono text-[11px] tabular text-ink-400">{formatDate(a.date)}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Quick links */}
      <section aria-label="Quick links" className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">Quick links</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex items-center justify-between rounded-card bg-canvas px-5 py-4 text-sm font-medium ring-1 ring-ink-200 transition-[box-shadow,ring-color] hover:shadow-[var(--shadow-2)] hover:ring-ink-300"
            >
              {link.label}
              <ArrowRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-900" strokeWidth={1.75} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
