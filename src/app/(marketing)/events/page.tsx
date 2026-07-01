import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { EventsExplorer } from "@/components/events/events-explorer";
import { Faq, type FaqItem } from "@/components/seo/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { getEvents } from "@/lib/repo";
import type { Track } from "@/lib/data/types";

export const metadata: Metadata = {
  title: "Debate, MUN & Public Speaking Competitions",
  description:
    "Browse ORVOX's debate competitions, Model UN-style committees, public speaking, and pitch events across India. Filter by track and register free.",
  alternates: { canonical: "/events" },
};

const faqItems: FaqItem[] = [
  {
    question: "Is ORVOX's debate competition free to enter?",
    answer:
      "Yes — every ORVOX debate, speaking, pitch, and MUN-style event is free to register for. Prize pools are funded by partners, not entry fees.",
  },
  {
    question: "How do I register for a debate competition on ORVOX?",
    answer:
      "Open an event above and select Register. It takes about two minutes, and you'll get an email confirmation with your round schedule.",
  },
  {
    question: "Does ORVOX host a Model United Nations (MUN) conference?",
    answer:
      "Yes — Youth Parliament is ORVOX's Model UN-style committee conference, with six committees, delegate resolutions, and a live press corps, running alongside our parliamentary debate and speaking tracks.",
  },
  {
    question: "Who can join an ORVOX debate or MUN competition?",
    answer:
      "High school and college students across India. Each event's Eligibility tab lists its own grade range, team size, and any school endorsement requirements.",
  },
];

const validTracks: Track[] = ["debate", "speaking", "pitch", "oped"];

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track } = await searchParams;
  const events = await getEvents();
  const initialTrack = validTracks.includes(track as Track) ? (track as Track) : "all";

  return (
    <>
      <PageHeader
        eyebrow="S03 · season slate"
        title="Every room, one season."
        description="Debate, Model UN-style committees, speaking, pitch, and op-ed — one season, every track. Pick a track, read the brief, and register before the seats run out."
      />
      <Container className="py-12 sm:py-16">
        <EventsExplorer events={events} initialTrack={initialTrack} />
      </Container>

      <Container className="max-w-3xl border-t border-ink-100 py-14">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Common questions</h2>
        <Faq items={faqItems} className="mt-8 border-t border-ink-200" />
      </Container>
      <FaqJsonLd items={faqItems} />
    </>
  );
}
