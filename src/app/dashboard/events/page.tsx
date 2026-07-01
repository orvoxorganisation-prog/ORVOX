import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DashHeader } from "@/components/app/dash-header";
import { EventCard } from "@/components/events/event-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { buttonVariants } from "@/components/ui/button";
import { getAccount, getEvents } from "@/lib/repo";

export const metadata: Metadata = { title: "Events", robots: { index: false } };

export default async function DashboardEventsPage() {
  const [account, events] = await Promise.all([getAccount(), getEvents()]);
  const registeredSlugs = new Set(account.registrations.map((r) => r.eventSlug));
  const registered = events.filter((e) => registeredSlugs.has(e.slug));
  const discover = events.filter((e) => !registeredSlugs.has(e.slug) && e.status !== "closed");

  return (
    <div className="mx-auto max-w-5xl">
      <DashHeader
        title="Events"
        description="Everything you're entered in, plus the rooms still open."
        actions={
          <Link href="/events" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            All events
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        }
      />

      <section aria-label="Registered">
        <Eyebrow>You're in</Eyebrow>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {registered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section aria-label="Discover" className="mt-12">
        <Eyebrow>Still open</Eyebrow>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {discover.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
