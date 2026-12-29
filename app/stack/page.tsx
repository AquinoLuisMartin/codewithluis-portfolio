import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.stack.label,
  description: pages.stack.description,
};

export default function StackPage() {
  return (
    <PageShell page={pages.stack}>
      <div className="grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
        {site.stack.map(({ group, items }) => (
          <section key={group}>
            <h2 className="micro text-gray-500">{group}</h2>
            <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200 font-mono text-[13px]">
              {items.map((item) => (
                <li key={item} className="py-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
