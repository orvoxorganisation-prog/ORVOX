import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";

const ribbon = [
  { value: "6", label: "host cities" },
  { value: "192", label: "rounds run" },
  { value: "38", label: "schools entered" },
  { value: "₹50L", label: "seed pool" },
];

/** Bold yellow broadcast poster — confident brand color, Swiss structure, no glow. */
export function Proof() {
  return (
    <section className="bg-yellow text-ink-900">
      <Container className="py-24 sm:py-32">
        <Reveal className="grid items-end gap-x-12 gap-y-8 border-b-2 border-ink-900 pb-12 lg:grid-cols-[auto_1fr]">
          <div data-reveal className="leading-[0.78]">
            <CountUp value={2847} group className="font-mono text-[clamp(6rem,20vw,15rem)] font-semibold tracking-tighter" />
          </div>
          <div data-reveal className="pb-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-900/60">Season 02, by the count</p>
            <h2 className="mt-3 max-w-md text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
              speakers took the floor. One walked out a founder, raised at nineteen.
            </h2>
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {ribbon.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              className={`py-9 ${i % 2 === 1 ? "pl-8" : ""} ${i >= 2 ? "border-t-2 border-ink-900 lg:border-t-0" : ""} ${i % 4 !== 0 ? "border-l-2 border-ink-900" : ""}`}
            >
              <div className="font-mono text-5xl font-semibold tabular tracking-tight">{s.value}</div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-900/60">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
