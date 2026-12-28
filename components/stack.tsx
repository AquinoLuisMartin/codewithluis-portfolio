import type { SiteContent } from "@/content/site";
import { SectionLabel } from "./section-label";

export function Stack({ stack }: Pick<SiteContent, "stack">) {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="container-page py-14"
    >
      <div className="border-t border-gray-200 pt-14">
        <SectionLabel id="stack-title" number="03">
          stack
        </SectionLabel>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map(({ group, items }) => (
            <div key={group}>
              <h3 className="micro text-gray-500">{group}</h3>
              <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200 font-mono text-[13px]">
                {items.map((item, index) => (
                  <li key={index} className="py-2.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
