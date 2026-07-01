import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Faq, type FaqItem } from "@/components/seo/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";

const items: FaqItem[] = [
  {
    question: "What is ORVOX?",
    answer:
      "ORVOX is a student platform for debate competitions, Model UN-style committees, and public speaking events across India — one place to register, compete, and see live results.",
  },
  {
    question: "Is ORVOX free to join?",
    answer:
      "Yes. Every ORVOX competition is free to enter — prize pools and production costs are covered by partners, not entry fees.",
  },
  {
    question: "Does ORVOX run Model United Nations (MUN) conferences?",
    answer:
      "Yes — Youth Parliament is ORVOX's Model UN-style committee conference, with delegates, position papers, and resolutions decided across six committees. It's listed on the events page alongside debate and speaking.",
  },
  {
    question: "Who can compete on ORVOX?",
    answer:
      "Any student — high school or college — can register for an ORVOX event. Each competition lists its own eligibility, from grade range to team size.",
  },
  {
    question: "How fast do I get feedback after a round?",
    answer:
      "Scores publish within minutes of a round closing, along with written feedback from the adjudicators who judged you.",
  },
];

export function FaqSection() {
  return (
    <section className="bg-void text-canvas">
      <Section>
        <Container className="max-w-3xl">
          <Eyebrow>/ questions</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Before you <em className="font-serif text-teal">register.</em>
          </h2>
          <Faq items={items} theme="dark" className="mt-10 border-t border-white/10" />
        </Container>
      </Section>
      <FaqJsonLd items={items} />
    </section>
  );
}
