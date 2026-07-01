import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/reveal";

const steps = [
  {
    n: "01",
    title: "Register",
    body: "Pick an event, fill one form, get a confirmation in your inbox. Solo or with a partner.",
  },
  {
    n: "02",
    title: "Compete",
    body: "Motions drop an hour before the round. You speak. The room shifts or it doesn't.",
  },
  {
    n: "03",
    title: "Get scored",
    body: "Panels mark you on the rubric. Standings publish within minutes of the room closing.",
  },
  {
    n: "04",
    title: "Get feedback",
    body: "Written notes from your judges land on your dashboard. You read them, then you go again.",
  },
];

/** A genuine four-step sequence — the only place numbered markers earn their keep. */
export function Process() {
  return (
    <Section>
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>/ how a season runs</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            From signup to <em className="font-serif text-teal-deep">standings.</em>
          </h2>
        </div>

        <Reveal className="mt-14 grid gap-px overflow-hidden rounded-card bg-ink-200 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {steps.map((step) => (
            <div key={step.n} data-reveal className="group bg-canvas p-6 transition-colors duration-200 hover:bg-ink-50 sm:p-7">
              <div className="font-mono text-sm font-medium text-ink-400">{step.n}</div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.body}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
