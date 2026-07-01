import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { MarqueeStrip } from "@/components/sections/marquee-strip";
import { UpcomingEvents } from "@/components/sections/upcoming-events";
import { Tracks } from "@/components/sections/tracks";
import { ScrollStory } from "@/components/sections/scroll-story";
import { JudgesBand } from "@/components/sections/judges-band";
import { Proof } from "@/components/sections/proof";
import { AlumQuote } from "@/components/sections/alum-quote";
import { ResourcesTeaser } from "@/components/sections/resources-teaser";
import { FaqSection } from "@/components/sections/faq-section";
import { ClosingCta } from "@/components/sections/closing-cta";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo/json-ld";
import { getEvents } from "@/lib/repo";

export const metadata: Metadata = {
  title: { absolute: "ORVOX — Student Debate, MUN & Public Speaking Platform" },
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const all = await getEvents();
  const order = ["debate-championship-2026", "public-speaking-contest", "founders-demo-day"];
  const heroEvents = order
    .map((slug) => all.find((e) => e.slug === slug))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <div className="bg-void text-canvas">
      <OrganizationJsonLd />
      <WebsiteJsonLd />
      <Hero events={heroEvents} />
      <MarqueeStrip />
      <UpcomingEvents />
      <Tracks />
      <ScrollStory />
      <JudgesBand />
      <Proof />
      <AlumQuote />
      <ResourcesTeaser />
      <FaqSection />
      <ClosingCta />
    </div>
  );
}
