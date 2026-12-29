import Link from "next/link";
import { SocialPill, primaryPill } from "@/components/ui/pill";
import { pages } from "@/content/pages";
import type { SiteContent } from "@/content/types";
import { riseDelay } from "@/lib/motion";
import { Portrait } from "./portrait";

export function Hero({ site }: { site: SiteContent }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex flex-1 items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-page relative grid items-center gap-14 md:grid-cols-[minmax(0,1fr)_19rem] md:gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_28rem]">
        <div>
          <p className="rise micro text-gray-500" style={riseDelay(50)}>
            {site.greeting}
          </p>
          <h1
            id="hero-title"
            className="rise mt-5 max-w-[17ch] font-pixel text-[clamp(2.5rem,7vw,5rem)] leading-none text-balance"
            style={riseDelay(120)}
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
            style={riseDelay(190)}
          >
            {site.pitch}
          </p>

          <div
            className="rise mt-8 flex flex-wrap gap-2"
            style={riseDelay(260)}
          >
            {site.email ? (
              <a href={`mailto:${site.email}`} className={primaryPill}>
                Email
              </a>
            ) : (
              <Link href={pages.contact.href} className={primaryPill}>
                Get in touch
              </Link>
            )}
            {site.socials.map((social) => (
              <SocialPill key={social.label} {...social} />
            ))}
          </div>

          <ul
            className="rise micro mt-10 flex flex-wrap gap-x-6 gap-y-2 text-gray-500"
            style={riseDelay(330)}
          >
            {site.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <div
          // Reaches into the bottom padding, so the photo fades out near the edge.
          className="rise mx-auto -mb-16 w-full max-w-sm md:max-w-none md:self-end lg:-mb-20"
          style={riseDelay(330)}
        >
          <Portrait photo={site.portrait} />
        </div>
      </div>
    </section>
  );
}
