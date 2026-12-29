import type { ReactNode } from "react";
import { pageList, type SitePage } from "@/content/pages";
import { riseDelay } from "@/lib/motion";
import { NextPageLink } from "./next-page-link";

type PageShellProps = {
  page: SitePage;
  children: ReactNode;
};

const pad = (value: number) => String(value).padStart(2, "0");

/** Shared frame for every inner page: heading, content, then the next page. */
export function PageShell({ page, children }: PageShellProps) {
  const index = pageList.indexOf(page);
  const next = pageList[index + 1];

  return (
    <>
      <div className="container-page flex-1 pt-28 pb-16 lg:pt-36 lg:pb-24">
        <header className="rise">
          <p className="micro text-gray-500">
            {pad(index + 1)} / {pad(pageList.length)}
          </p>
          <h1 className="mt-4 font-pixel text-[clamp(2rem,8vw,3rem)] leading-none text-balance">
            {page.title}
          </h1>
          <p className="mt-4 max-w-prose text-gray-500">{page.description}</p>
        </header>

        <div className="rise mt-10 lg:mt-14" style={riseDelay(120)}>
          {children}
        </div>
      </div>

      {next && <NextPageLink page={next} />}
    </>
  );
}
