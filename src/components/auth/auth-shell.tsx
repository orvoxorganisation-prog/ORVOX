import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Equalizer } from "@/components/ui/equalizer";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Avatar } from "@/components/ui/avatar";

/** Split auth layout — form on the left, cinematic brand panel on the right. */
export function AuthShell({
  children,
  heading,
  sub,
}: {
  children: React.ReactNode;
  heading: React.ReactNode;
  sub: string;
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Form side */}
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">
            <h1 className="text-3xl font-bold tracking-tight">{heading}</h1>
            <p className="mt-2 text-[15px] text-ink-500">{sub}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
        <p className="text-center text-[12px] text-ink-400 lg:text-left">
          <Link href="/" className="hover:text-ink-700">← Back to orvox.in</Link>
        </p>
      </div>

      {/* Brand side */}
      <div data-stage className="stage-surface relative hidden flex-col justify-between overflow-hidden p-12 lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 flex w-2/3 items-end justify-end gap-4 pr-10 opacity-40"
        >
          {[40, 70, 55, 85, 50].map((h, i) => (
            <span
              key={i}
              className="block w-14 rounded-full bg-ink-800"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <Eyebrow className="relative text-ink-400">S03 · applications live</Eyebrow>

        <div className="relative">
          <h2 className="display text-5xl text-canvas">
            Argue <em className="text-yellow">better.</em>
            <br />
            Win <em className="text-teal">louder.</em>
          </h2>
          <div className="mt-10 flex items-center gap-4 rounded-feature bg-ink-900/60 p-5 ring-1 ring-inset ring-ink-800">
            <Avatar name="Kabir S." accent="rose" size={44} />
            <div>
              <p className="text-sm leading-relaxed text-ink-200">
                “Walked in ready to argue. Walked out with a co-founder.”
              </p>
              <p className="mt-1 text-[12px] text-ink-500">Kabir S. · S01 alum, founder</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">
          <Equalizer className="h-3 text-yellow" />
          orvox.in/s03
        </div>
      </div>
    </div>
  );
}
