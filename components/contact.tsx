import type { SiteContent } from "@/content/site";
import { SectionLabel } from "./section-label";
import { SmartLink, SocialPill, primaryPill } from "./smart-link";

export function Contact({
  closing,
  email,
  socials,
}: Pick<SiteContent, "closing" | "email" | "socials">) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden pt-14 pb-40"
    >
      <div
        aria-hidden
        className="halftone absolute inset-x-0 bottom-0 h-36 [mask-image:radial-gradient(ellipse_65%_50%_at_35%_50%,black,transparent)]"
      />

      <div className="container-page relative">
        <div className="border-t border-gray-200 pt-14">
          <SectionLabel id="contact-title" number="06">
            contact
          </SectionLabel>

          <p className="mt-10 max-w-[12ch] font-pixel text-[clamp(2.75rem,7vw,5rem)] leading-none text-balance">
            {closing}
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {email ? (
              <SmartLink href={`mailto:${email}`} className={primaryPill}>
                Email
              </SmartLink>
            ) : (
              <SocialPill label="[your@email.com]" />
            )}
            {socials.map((social) => (
              <SocialPill key={social.label} {...social} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
