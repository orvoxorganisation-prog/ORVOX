import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <Logo />
      <p className="mt-12 font-mono text-7xl font-semibold tabular tracking-tighter sm:text-8xl">404</p>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">
        This room's <em className="font-serif text-teal-deep">empty.</em>
      </h1>
      <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-500">
        The page you're after moved, closed, or never existed. Let's get you back to the floor.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
          Back home
        </Link>
        <Link href="/events" className={buttonVariants({ variant: "ghost", size: "lg" })}>
          Browse events
        </Link>
      </div>
    </main>
  );
}
