import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface TrackCard {
  tag: string;
  title: string;
  verb: string;
  blurb: string;
  stat: string;
  statLabel: string;
  href: string;
  span: string;
  text: string;
  bar: string;
  hover: string;
}

const tracks: TrackCard[] = [
  {
    tag: "BP · MUN", title: "Debate.", verb: "argue.",
    blurb: "British and Asian Parliamentary, plus Model UN-style committee rounds. Real motions, fast breaks.",
    stat: "04", statLabel: "qualifier rounds", href: "/events?track=debate",
    span: "lg:col-span-7", text: "text-teal", bar: "bg-teal", hover: "hover:border-teal/40",
  },
  {
    tag: "Demo Days", title: "Pitch.", verb: "build.",
    blurb: "Student founders pitch shipped products to operators who write real cheques.",
    stat: "₹50L", statLabel: "seed pool", href: "/events?track=pitch",
    span: "lg:col-span-5", text: "text-yellow", bar: "bg-yellow", hover: "hover:border-yellow/40",
  },
  {
    tag: "Stagecraft", title: "Speaking.", verb: "say it.",
    blurb: "Prepared, impromptu, and a main-stage final under lights that don't blink.",
    stat: "120", statLabel: "finalists", href: "/events?track=speaking",
    span: "lg:col-span-5", text: "text-rose-deep", bar: "bg-rose-deep", hover: "hover:border-rose-deep/40",
  },
  {
    tag: "Op-Ed", title: "Write.", verb: "ship it.",
    blurb: "One prompt, forty-eight hours, eight hundred words. Editors score the best onto the wall.",
    stat: "48", statLabel: "hours on the clock", href: "/events?track=oped",
    span: "lg:col-span-7", text: "text-canvas", bar: "bg-white/40", hover: "hover:border-white/30",
  },
];

export function Tracks() {
  return (
    <section className="bg-void text-canvas">
      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
            <h2 className="max-w-2xl text-5xl font-bold tracking-tight sm:text-6xl">
              Four tracks. <em className="text-teal">One</em> forum.
            </h2>
            <p className="max-w-xs text-[15px] leading-relaxed text-ink-400">
              Pick a lane or run all four. Every track ends in a room with a result.
            </p>
          </div>

          <Reveal className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12" stagger={0.08}>
            {tracks.map((track) => (
              <Link
                key={track.title}
                href={track.href}
                data-reveal
                className={cn(
                  "group relative flex min-h-[16rem] flex-col overflow-hidden rounded-card border border-white/10 bg-white/[0.02] p-8 transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:bg-white/[0.04]",
                  track.span,
                  track.hover,
                )}
              >
                {/* accent rule */}
                <span className={cn("absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100", track.bar)} />

                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-500">{track.tag}</span>
                  <ArrowUpRight className={cn("h-5 w-5 opacity-30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100", track.text)} strokeWidth={1.5} />
                </div>

                <div className="mt-10 flex items-baseline gap-3">
                  <h3 className="text-4xl font-bold tracking-tight text-canvas">{track.title}</h3>
                  <p className={cn("font-serif text-3xl italic", track.text)}>{track.verb}</p>
                </div>
                <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-ink-400">{track.blurb}</p>

                <div className="mt-auto flex items-end gap-3 border-t border-white/8 pt-6">
                  <span className="font-mono text-4xl font-semibold tabular tracking-tight text-canvas">{track.stat}</span>
                  <span className="pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500">{track.statLabel}</span>
                </div>
              </Link>
            ))}
          </Reveal>
        </Container>
      </Section>
    </section>
  );
}
