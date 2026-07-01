import type { Metadata } from "next";
import { Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ContactForm } from "@/components/contact/contact-form";
import { InstagramIcon, XIcon, YoutubeIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact ORVOX — Hosting, Judging & Press",
  description:
    "Want to host an ORVOX debate or MUN competition, judge a round, or talk to press? Reach our team directly — we read every message within a day or two.",
  alternates: { canonical: "/contact" },
};

const socials = [
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: InstagramIcon },
  { label: "Twitter", href: siteConfig.socials.twitter, Icon: XIcon },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: YoutubeIcon },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: LinkedinIcon },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="/ contact"
        title="Say it."
        description="Hosting a competition, judging, press, or just have a question? We actually read these."
      />

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_340px] lg:gap-16">
        <ContactForm />

        <aside className="space-y-8">
          <div>
            <Eyebrow>Direct</Eyebrow>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-ink-400" strokeWidth={1.75} />
                <div>
                  <p className="text-sm font-medium text-ink-800">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-ink-500 hover:text-ink-900">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-ink-400" strokeWidth={1.75} />
                <div>
                  <p className="text-sm font-medium text-ink-800">Base</p>
                  <p className="text-sm text-ink-500">{siteConfig.city}, India</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-ink-400" strokeWidth={1.75} />
                <div>
                  <p className="text-sm font-medium text-ink-800">Reply time</p>
                  <p className="text-sm text-ink-500">Within a day or two</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <Eyebrow>Follow</Eyebrow>
            <div className="mt-4 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="press inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-700 ring-1 ring-inset ring-ink-300 transition-colors hover:bg-ink-900 hover:text-canvas"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </Container>
    </>
  );
}
