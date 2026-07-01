import { Container, Section } from "@/components/ui/container";
import { Avatar } from "@/components/ui/avatar";
import { Reveal } from "@/components/motion/reveal";

/** Full-bleed immersive alum quote — massive serif on the void, rose glow. */
export function AlumQuote() {
  return (
    <section className="relative overflow-hidden bg-void text-canvas">
      <Section className="relative py-28 sm:py-36">
        <Container>
          <Reveal>
            <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.22em] text-rose-deep">/ alumni · s02</p>
            <blockquote
              data-reveal
              className="mt-8 max-w-5xl font-serif text-[clamp(2rem,6vw,4.5rem)] italic leading-[1.08] text-canvas"
            >
              “Walked in{" "}
              <span className="rounded-[6px] bg-canvas px-3 not-italic font-sans text-[0.82em] font-semibold text-stage">
                ready to argue
              </span>
              . Walked out with a co-founder, a thesis, and a flight to Mumbai.”
            </blockquote>

            <div data-reveal className="mt-12 flex items-center gap-4">
              <Avatar name="Kabir S." accent="rose" size={52} />
              <div>
                <p className="text-lg font-semibold tracking-tight">Kabir S.</p>
                <p className="text-sm text-ink-400">S01 alum · founder, Verse · raised seed at 19</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </section>
  );
}
