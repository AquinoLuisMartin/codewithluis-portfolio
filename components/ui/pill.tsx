import type { SiteLink } from "@/content/types";
import { Arrow, SmartLink } from "./smart-link";

const pill =
  "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[13px] transition-colors duration-200";

export const primaryPill = `${pill} border-ink bg-ink text-background hover:border-gray-700 hover:bg-gray-700`;

export function SocialPill({ href, label }: SiteLink) {
  return (
    <SmartLink
      href={href}
      className={`group/link ${pill} ${
        href
          ? "border-gray-200 bg-gray-50 text-ink hover:border-gray-400"
          : "border-dashed border-gray-300 text-gray-500"
      }`}
    >
      {label}
      {href && <Arrow />}
    </SmartLink>
  );
}
