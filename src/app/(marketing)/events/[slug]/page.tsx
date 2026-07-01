import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Calendar, MapPin, GraduationCap, Trophy, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Equalizer } from "@/components/ui/equalizer";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ShareButton } from "@/components/ui/share-button";
import { EventDetailTabs } from "@/components/events/event-detail-tabs";
import { EventStatusBadge } from "@/components/events/event-status-badge";
import { Countdown } from "@/components/motion/countdown";
import { EventJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { getEventBySlug, getEventSlugs } from "@/lib/repo";
import { accentOf, trackLabel } from "@/lib/accent";
import { cn, formatDateRange, formatINR, daysUntil } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = await getEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};
  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: { title: `${event.title} — ORVOX`, description: event.summary },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const accent = accentOf(event.accent);
  const isStage = event.accent === "stage";
  const seatsLeft = event.seatsTotal - event.seatsFilled;
  const full = seatsLeft <= 0;
  const closes = daysUntil(event.registrationDeadline);

  const facts = [
    { Icon: Calendar, label: "Dates", value: formatDateRange(event.startDate, event.endDate) },
    { Icon: MapPin, label: "Where", value: event.venue },
    { Icon: GraduationCap, label: "Eligibility", value: event.eligibility },
    ...(event.prizePool
      ? [{ Icon: Trophy, label: "Prize pool", value: formatINR(event.prizePool) }]
      : []),
  ];

  return (
    <>
      <EventJsonLd event={event} />
      <BreadcrumbJsonLd
        items={[
          { name: "Events", href: "/events" },
          { name: event.title, href: `/events/${event.slug}` },
        ]}
      />

      <div className="pt-24 sm:pt-28">
        <Container>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-500">
            <Link href="/events" className="hover:text-ink-900">Events</Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-300" strokeWidth={2} />
            <span className="truncate text-ink-700">{event.title}</span>
          </nav>

          {/* Hero */}
          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-stretch">
            {/* Poster */}
            <div
              data-stage={isStage ? "" : undefined}
              className={cn(
                "relative flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-feature p-8 sm:p-10",
                accent.soft,
                isStage && "text-canvas",
              )}
            >
              <div className="flex items-center justify-between">
                <Eyebrow className={isStage ? "text-ink-400" : accent.ink}>
                  {event.season} · {trackLabel[event.track]}
                </Eyebrow>
                <Equalizer
                  live={event.status === "live"}
                  className={cn("h-5", isStage ? "text-yellow" : accent.text)}
                />
              </div>
              <div>
                <p className={cn("font-serif text-2xl italic", isStage ? "text-yellow" : accent.text)}>
                  {event.subtitle}
                </p>
                <div className={cn("mt-2 font-mono text-6xl font-semibold tabular leading-none tracking-tight", isStage ? "text-canvas" : "text-ink-900")}>
                  {event.heroStat.value}
                </div>
                <div className={cn("eyebrow mt-2", isStage ? "text-ink-400" : accent.ink)}>
                  {event.heroStat.label}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <EventStatusBadge status={event.status} deadline={event.registrationDeadline} />
                <Badge variant="ghost">{event.format}</Badge>
                <Badge variant="ghost">{event.mode}</Badge>
              </div>
              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-[2.75rem]">
                {event.title}
              </h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-500">{event.summary}</p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-start gap-3">
                    <fact.Icon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-ink-400" strokeWidth={1.75} />
                    <div>
                      <dt className="eyebrow">{fact.label}</dt>
                      <dd className="mt-1 text-sm font-medium text-ink-800">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                <Link
                  href={`/events/${event.slug}/register`}
                  className={buttonVariants({ variant: full ? "ghost" : "primary", size: "lg" })}
                  aria-disabled={false}
                >
                  {full ? "Join waitlist" : "Register now"}
                </Link>
                <ShareButton title={`${event.title} — ORVOX`} text={event.summary} />
              </div>
            </div>
          </div>

          {/* Body + aside */}
          <div className="mt-16 grid gap-12 pb-8 lg:grid-cols-[1fr_320px]">
            <EventDetailTabs event={event} />

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-feature bg-ink-50 p-6 ring-1 ring-ink-200">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow">Entry</span>
                  <span className="text-sm font-semibold text-success">Free</span>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-ink-500">Seats</span>
                    <span className="font-mono tabular text-ink-700">
                      {full ? "Full" : `${seatsLeft} left`}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-200">
                    <div
                      className={cn("h-full rounded-full", full ? "bg-ink-400" : accent.solid)}
                      style={{ width: `${Math.max(6, Math.round((event.seatsFilled / event.seatsTotal) * 100))}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 border-t border-ink-200 pt-5">
                  <div className="flex items-center gap-2 text-sm text-ink-500">
                    <Clock className="h-4 w-4" strokeWidth={1.75} />
                    {closes > 0 ? "Registration closes in" : "Registration closed"}
                  </div>
                  {closes > 0 && (
                    <div className="mt-3">
                      <Countdown target={event.registrationDeadline} />
                    </div>
                  )}
                </div>

                <Link
                  href={`/events/${event.slug}/register`}
                  className={cn(buttonVariants({ variant: full ? "ghost" : "primary", size: "lg" }), "mt-6 w-full")}
                >
                  {full ? "Join waitlist" : "Register now"}
                </Link>
                <p className="mt-3 text-center text-[12px] text-ink-400">
                  Takes two minutes. Confirmation by email.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </div>
    </>
  );
}
