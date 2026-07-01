import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Calendar, MapPin, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RegistrationForm } from "@/components/events/registration-form";
import { getEventBySlug, getEventSlugs } from "@/lib/repo";
import { accentOf, trackLabel } from "@/lib/accent";
import { cn, formatDateRange } from "@/lib/utils";
import type { categoryOptions } from "@/lib/validations/registration";
import type { Track } from "@/lib/data/types";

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
    title: `Register · ${event.title}`,
    description: `Register for ${event.title}. ${event.summary}`,
    robots: { index: false, follow: true },
  };
}

const trackToCategory: Record<Track, (typeof categoryOptions)[number] | undefined> = {
  debate: "Debate",
  speaking: "Public speaking",
  pitch: "Pitch",
  oped: undefined,
};

const perks = [
  "Round schedule and motions in your dashboard",
  "Live scores within minutes of each room",
  "Written feedback from the panel that judged you",
];

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const accent = accentOf(event.accent);

  return (
    <div className="pt-24 sm:pt-28">
      <Container>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-500">
          <Link href="/events" className="hover:text-ink-900">Events</Link>
          <ChevronRight className="h-3.5 w-3.5 text-ink-300" strokeWidth={2} />
          <Link href={`/events/${event.slug}`} className="truncate hover:text-ink-900">{event.title}</Link>
          <ChevronRight className="h-3.5 w-3.5 text-ink-300" strokeWidth={2} />
          <span className="text-ink-700">Register</span>
        </nav>

        <div className="mt-6 grid gap-12 pb-8 lg:grid-cols-[1fr_340px]">
          <div>
            <Eyebrow items={[event.season, trackLabel[event.track], event.city]} />
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Lock your <em className="font-serif text-teal-deep">seat.</em>
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-500">
              One form, two minutes. You'll get a confirmation and everything you need
              to walk in ready.
            </p>

            <div className="mt-10">
              <RegistrationForm
                slug={event.slug}
                eventTitle={event.title}
                defaultCategory={trackToCategory[event.track]}
              />
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className={cn("overflow-hidden rounded-feature", accent.soft, event.accent === "stage" && "text-canvas")}>
              <div className="p-6">
                <Eyebrow className={event.accent === "stage" ? "text-ink-400" : accent.ink}>
                  You're registering for
                </Eyebrow>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">{event.title}</h2>
                <p className={cn("font-serif text-xl italic", event.accent === "stage" ? "text-yellow" : accent.text)}>
                  {event.subtitle}
                </p>

                <dl className={cn("mt-5 space-y-3 text-sm", event.accent === "stage" ? "text-ink-300" : accent.ink)}>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 shrink-0 opacity-70" strokeWidth={1.75} />
                    <dd className="font-mono text-[13px] tabular">
                      {formatDateRange(event.startDate, event.endDate)}
                    </dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 opacity-70" strokeWidth={1.75} />
                    <dd>{event.venue}</dd>
                  </div>
                </dl>
              </div>

              <div className="bg-canvas/50 p-6">
                <p className="eyebrow text-ink-500">What you get</p>
                <ul className="mt-4 space-y-3">
                  {perks.map((perk) => (
                    <li key={perk} className="flex gap-3 text-[13.5px] leading-relaxed text-ink-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={2} />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
