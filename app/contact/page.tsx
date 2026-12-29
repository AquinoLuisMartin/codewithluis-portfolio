import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SocialPill, primaryPill } from "@/components/ui/pill";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.contact.label,
  description: pages.contact.description,
};

export default function ContactPage() {
  return (
    <>
      <PageShell page={pages.contact}>
        <div className="flex flex-wrap gap-2">
          {site.email ? (
            <a href={`mailto:${site.email}`} className={primaryPill}>
              {site.email}
            </a>
          ) : (
            <SocialPill label="[your@email.com]" />
          )}
          {site.socials.map((social) => (
            <SocialPill key={social.label} {...social} />
          ))}
        </div>
      </PageShell>

      <div
        aria-hidden
        className="halftone h-36 [mask-image:radial-gradient(ellipse_65%_50%_at_35%_50%,black,transparent)]"
      />
    </>
  );
}
