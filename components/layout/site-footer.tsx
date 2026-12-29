import { SectionLink } from "@/components/ui/section-link";
import { LogoMark } from "./logo-mark";

export function SiteFooter({ handle }: { handle: string }) {
  return (
    <footer className="border-t border-gray-200">
      <div className="container-page micro flex items-center justify-between gap-4 py-4 text-gray-500">
        <span className="flex items-center gap-3">
          <LogoMark className="h-5 w-auto text-ink" />© {handle}
        </span>
        <SectionLink
          to="top"
          className="flex min-h-11 items-center transition-colors duration-200 hover:text-ink"
        >
          Back to top ↑
        </SectionLink>
      </div>
    </footer>
  );
}
