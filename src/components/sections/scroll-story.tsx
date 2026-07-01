import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const steps = [
  { n: "01", title: "Register", body: "Pick an event, fill one form, get a confirmation. Solo, or bring a partner.", dot: "bg-teal" },
  { n: "02", title: "Compete", body: "Motions drop an hour before the round. You speak. The room shifts or it doesn't.", dot: "bg-yellow" },
  { n: "03", title: "Get scored", body: "Panels mark you on the rubric. Standings publish within minutes of the room closing.", dot: "bg-rose-deep" },
  { n: "04", title: "Get feedback", body: "Written notes from your judges land on your dashboard. You read them, then go again.", dot: "bg-teal" },
];

/** The run of play — a broadcast timeline, four nodes on one rule. */
export function ScrollStory() {
  return (
    <section className="bg-stage text-canvas">
      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-5xl font-bold tracking-tight sm:text-6xl">
              The run of <em className="text-yellow">play.</em>
            </h2>
            <p className="max-w-xs font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
              Signup to standings · one season
            </p>
          </div>

          <Reveal className="relative mt-16 grid gap-12 lg:grid-cols-4 lg:gap-8" stagger={0.1}>
            {/* connecting rule */}
            <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/12 lg:block" />
            {steps.map((step) => (
              <div key={step.n} data-reveal className="relative">
                <span className={cn("block h-3.5 w-3.5 rounded-full ring-4 ring-stage", step.dot)} />
                <div className="mt-7 font-mono text-sm text-ink-500">{step.n}</div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-400">{step.body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>
    </section>
  );
}
