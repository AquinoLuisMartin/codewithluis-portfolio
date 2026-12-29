import Link from "next/link";
import type { SitePage } from "@/content/pages";

/** Full-width link that leads the reader on to the next page. */
export function NextPageLink({ page }: { page: SitePage }) {
  return (
    <nav aria-label="Next page" className="border-t border-gray-200">
      <Link
        href={page.href}
        className="group/next container-page flex items-center justify-between gap-4 py-8"
      >
        <span className="micro text-gray-500">Next</span>
        <span className="flex items-baseline gap-3 font-pixel text-xl leading-none lowercase sm:text-2xl">
          {page.label}
          <span
            aria-hidden
            className="font-sans transition-transform duration-200 group-hover/next:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    </nav>
  );
}
