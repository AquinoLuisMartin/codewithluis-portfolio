import type { CSSProperties } from "react";
import type { SiteContent } from "@/content/site";
import { ResumeCard } from "./resume-card";
import { SectionLink } from "./section-link";
import { SocialPill, primaryPill } from "./smart-link";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

export function Hero({ site }: { site: SiteContent }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-36 pb-32 lg:pt-44 lg:pb-40"
    >
      <div
        aria-hidden
        className="halftone absolute inset-x-0 bottom-0 h-28 lg:h-36 [mask-image:radial-gradient(ellipse_65%_50%_at_65%_50%,black,transparent)]"
      />

      <div className="container-page relative grid items-center gap-16 md:grid-cols-[minmax(0,1fr)_16rem] lg:gap-24">
        <div>
          <p className="rise micro text-gray-500" style={delay(50)}>
            {site.greeting}
          </p>
          <h1
            id="hero-title"
            className="rise mt-5 max-w-[17ch] font-pixel text-[clamp(2.75rem,7vw,5rem)] leading-none text-balance"
            style={delay(120)}
          >
            {/* Keep hyphenated words such as "full-stack" on one line. */}
            {site.headline.split(/(\S+-\S+)/).map((part, index) =>
              index % 2 ? (
                <span key={index} className="whitespace-nowrap">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h1>
          <p
            className="rise mt-6 max-w-md text-[17px] text-gray-500"
            style={delay(190)}
          >
            {site.pitch}
          </p>

          <div className="rise mt-8 flex flex-wrap gap-2" style={delay(260)}>
            {site.email ? (
              <a href={`mailto:${site.email}`} className={primaryPill}>
                Email
              </a>
            ) : (
              <SectionLink to="contact" className={primaryPill}>
                Get in touch
              </SectionLink>
            )}
            {site.socials.map((social) => (
              <SocialPill key={social.label} {...social} />
            ))}
          </div>

          <ul
            className="rise micro mt-10 flex flex-wrap gap-x-6 gap-y-2 text-gray-500"
            style={delay(330)}
          >
            {site.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className="rise md:justify-self-end" style={delay(330)}>
          <ResumeCard {...site.resume} />
        </div>
      </div>
    </section>
  );
}
