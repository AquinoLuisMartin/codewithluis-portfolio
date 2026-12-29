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

/** Arrow glyph that nudges up and right when its `group/link` is hovered. */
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
