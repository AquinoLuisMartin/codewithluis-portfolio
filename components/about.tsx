import type { SiteContent } from "@/content/site";
import { SectionLabel } from "./section-label";

export function About({ bio, stats }: Pick<SiteContent, "bio" | "stats">) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-page py-14"
    >
      <div className="border-t border-gray-200 pt-14">
        <SectionLabel id="about-title" number="02">
          about
        </SectionLabel>

        <div className="mt-10 grid gap-12 md:grid-cols-2 lg:gap-24">
          <div className="max-w-prose space-y-5 text-[17px] leading-[1.7]">
            {bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* 1px gaps over a gray fill draw the dividers for any item count */}
          <dl className="grid grid-cols-2 gap-px self-start border-y border-gray-200 bg-gray-200">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse justify-end gap-3 bg-background px-5 py-6"
              >
                <dt className="micro text-gray-500">{stat.label}</dt>
                <dd className="font-pixel text-4xl leading-none">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
