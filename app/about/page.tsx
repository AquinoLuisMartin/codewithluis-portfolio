import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.about.label,
  description: pages.about.description,
};

export default function AboutPage() {
  return (
    <PageShell page={pages.about}>
      <div className="grid gap-12 md:grid-cols-2 lg:gap-24">
        <div className="max-w-prose space-y-5 text-[17px] leading-[1.7]">
          {site.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* 1px gaps over a gray fill draw the dividers for any item count */}
        <dl className="grid grid-cols-2 gap-px self-start border-y border-gray-200 bg-gray-200">
          {site.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-3 bg-background px-4 py-6 sm:px-5"
            >
              <dt className="micro text-gray-500">{stat.label}</dt>
              <dd className="font-pixel text-4xl leading-none">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </PageShell>
  );
}
