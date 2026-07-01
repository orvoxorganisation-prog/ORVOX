import type { Metadata } from "next";
import Link from "next/link";
import { Mic, Gavel, Users } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Faq, type FaqItem } from "@/components/seo/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About ORVOX — Student Debate & Leadership Community" },
  description:
    "ORVOX is a youth forum for debate, public speaking, and student leadership — real competitions, honest feedback, and a community built to last.",
  alternates: { canonical: "/about" },
};

const faqItems: FaqItem[] = [
  {
    question: "Does competing on ORVOX help with leadership development?",
    answer:
      "Yes — arguing in front of a panel, running a committee position, or leading a team through a season are leadership reps in themselves. Coaches use ORVOX rounds as a structured way to build those skills.",
  },
  {
    question: "Is ORVOX just for debate, or public speaking too?",
    answer:
      "Both, plus Model UN-style committees and pitch. Public speaking and critical thinking sit at the centre of every track, not just the debate rounds.",
  },
  {
    question: "Can I join without a debate club at my school?",
    answer:
      "Yes — most events take individual registrations, and Youth Parliament and the speaking tracks are built for solo delegates and speakers.",
  },
  {
    question: "Is there a student community beyond competition day?",
    answer:
      "Your dashboard follows you across the season — announcements, saved resources, and results — so the community doesn't end when a round does.",
  },
];

const personas = [
  {
    Icon: Mic,
    title: "Competitors",
    body: "Register once, find your rounds, and get feedback you can act on. School or college, first timer or finalist.",
  },
  {
    Icon: Gavel,
    title: "Judges & adjudicators",
    body: "Score on a clear rubric, submit written feedback, and move to the next room without paperwork in the way.",
  },
  {
    Icon: Users,
    title: "Coaches & mentors",
    body: "Follow your students across events, see how they're scored, and point them at the resources that close the gap.",
  },
];

const values = [
  { n: "01", title: "Results, not certificates", body: "Every room ends in a standing. Scores publish in minutes, not weeks." },
  { n: "02", title: "Feedback that's specific", body: "No black-box decisions. You see who judged you and exactly what they said." },
  { n: "03", title: "Logistics out of the way", body: "One form, one dashboard, one schedule. The competition should be the hard part." },
];

export default function AboutPage() {
  return (
    <>
      {/* Manifesto */}
      <Section className="pt-32 pb-12 sm:pt-40 sm:pb-16">
        <Container>
          <Eyebrow>/ about ORVOX</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.25rem,6vw,4rem)] font-bold leading-[1.04] tracking-tight">
            A youth forum for people who'd rather{" "}
            <span className="rounded-[4px] bg-yellow px-2 leading-tight">argue</span> than scroll.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-500">
            {siteConfig.name} is one place for debate and public speaking — registrations,
            schedules, live scoring, and feedback that actually helps. We built it so the
            competition is the hard part, not the logistics.
          </p>
        </Container>
      </Section>

      {/* Mission split */}
      <Section className="border-y border-ink-100 bg-ink-50/60 py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>/ the mission</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              One stage for the whole season.
            </h2>
          </div>
          <div className="space-y-4 text-[15.5px] leading-relaxed text-ink-600">
            <p>
              Debate and speech competitions are scattered across forms, spreadsheets, and group
              chats. Schedules change without warning. Results take weeks. Feedback, when it comes,
              is a number with no story behind it.
            </p>
            <p>
              ORVOX puts the whole thing in one place: find a competition, register in two minutes,
              follow your rounds, and read structured feedback from the adjudicators who judged you —
              all while the season is still live.
            </p>
            <p>
              It's built for the students building leadership and critical-thinking skills one round
              at a time, the judges who take the rubric seriously, and the coaches who quietly make
              all of it work.
            </p>
          </div>
        </Container>
      </Section>

      {/* Personas */}
      <Section>
        <Container>
          <Eyebrow>/ who it's for</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Three seats, one room.</h2>
          <Reveal className="mt-10 grid gap-4 md:grid-cols-3" stagger={0.08}>
            {personas.map((p) => (
              <div key={p.title} data-reveal className="rounded-card bg-canvas p-7 ring-1 ring-ink-200">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-canvas">
                  <p.Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{p.body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* FAQ */}
      <Section className="pt-0">
        <Container className="max-w-3xl">
          <Eyebrow>/ questions</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Leadership, answered.</h2>
          <Faq items={faqItems} className="mt-8 border-t border-ink-200" />
        </Container>
      </Section>
      <FaqJsonLd items={faqItems} />

      {/* Values */}
      <Section className="pt-0">
        <Container>
          <div className="rounded-banner bg-stage p-8 text-canvas sm:p-14" data-stage>
            <Eyebrow className="text-ink-400">/ how we run it</Eyebrow>
            <Reveal className="mt-8 grid gap-px overflow-hidden rounded-card bg-ink-800 md:grid-cols-3" stagger={0.08}>
              {values.map((v) => (
                <div key={v.n} data-reveal className="bg-stage p-7">
                  <div className="font-mono text-sm text-ink-500">{v.n}</div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400">{v.body}</p>
                </div>
              ))}
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/signup" className={buttonVariants({ variant: "light", size: "lg" })}>
                Sign up
              </Link>
              <Link href="/events" className={buttonVariants({ variant: "ghostDark", size: "lg" })}>
                Browse events
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
