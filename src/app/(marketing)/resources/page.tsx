import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ResourcesExplorer } from "@/components/resources/resources-explorer";
import { buttonVariants } from "@/components/ui/button";
import { getResources, getFeaturedResource } from "@/lib/repo";
import { trackLabel } from "@/lib/accent";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Free Debate & MUN Guides, Drills, Templates",
  description:
    "Free debate guides, MUN committee prep, and public-speaking drills and templates from the coaches and chairs who run ORVOX rooms. No login required.",
  alternates: { canonical: "/resources" },
};

export default async function ResourcesPage() {
  const [all, featured] = await Promise.all([getResources(), getFeaturedResource()]);
  const rest = featured ? all.filter((r) => r.id !== featured.id) : all;

  return (
    <>
      <PageHeader
        eyebrow="library · free, no login"
        title="Walk in ready."
        description="Guides, drills, and templates written for people who actually compete. Read what you need, skip what you don't."
      />

      <Container className="py-12 sm:py-16">
        {featured && (
          <Link
            href={`/resources/${featured.slug}`}
            className="group mb-10 grid overflow-hidden rounded-feature bg-teal-soft transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 lg:grid-cols-[1.4fr_1fr]"
          >
            <div className="p-8 sm:p-10">
              <Eyebrow className="text-teal-ink" items={["Featured", trackLabel[featured.track]]} />
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-teal-ink">
                {featured.description}
              </p>
              <div className="mt-8 flex items-center gap-4">
                <span className={cn(buttonVariants({ variant: "primary", size: "md" }), "group/btn pointer-events-none")}>
                  Read the guide
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[12px] tabular text-teal-ink">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {featured.minutes} min · {featured.author}
                </span>
              </div>
            </div>
            <div className="hidden items-center justify-center bg-teal/15 p-10 lg:flex">
              <span className="font-mono text-[7rem] font-semibold leading-none text-teal-deep/40">
                {featured.minutes}
                <span className="text-3xl">m</span>
              </span>
            </div>
          </Link>
        )}

        <ResourcesExplorer resources={rest} />
      </Container>
    </>
  );
}
