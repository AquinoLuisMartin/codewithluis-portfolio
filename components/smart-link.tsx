import type { ReactNode } from "react";

type SmartLinkProps = {
  href?: string;
  className?: string;
  /** Extra classes applied only when there is no URL yet. */
  inactiveClassName?: string;
  children: ReactNode;
};

/** A link when `href` is set, plain inactive text when it is not. */
export function SmartLink({
  href,
  className = "",
  inactiveClassName = "",
  children,
}: SmartLinkProps) {
  if (!href) {
    return (
      <span className={`${className} ${inactiveClassName}`}>{children}</span>
    );
  }

  const external = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** Arrow glyph that nudges up and right when its `group` is hovered. */
export function Arrow() {
  return (
    <span
      aria-hidden
      className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
    >
      ↗
    </span>
  );
}

const pill =
  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[13px] transition-colors duration-200";

export const primaryPill = `${pill} border-ink bg-ink text-background hover:border-gray-700 hover:bg-gray-700`;

export function SocialPill({ href, label }: { href?: string; label: string }) {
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
