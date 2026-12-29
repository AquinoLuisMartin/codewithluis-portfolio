import { Arrow, SmartLink } from "./smart-link";

type TextLinkProps = {
  href?: string;
  label: string;
  /** Read after the label by screen readers, e.g. the project title. */
  context: string;
  /** Shown instead of the link while there is no URL. */
  placeholder?: string;
};

/** Small underlined link with an arrow, e.g. "View project ↗". */
export function TextLink({ href, label, context, placeholder }: TextLinkProps) {
  return (
    <SmartLink
      href={href}
      className="group/link inline-flex items-center gap-1.5 text-[13px] pointer-coarse:min-h-11"
      inactiveClassName="text-gray-500"
    >
      {href ? (
        <>
          <span className="underline decoration-ink/25 underline-offset-2 transition-colors duration-200 group-hover/link:decoration-ink">
            {label}
          </span>
          <span className="sr-only">: {context}</span>
          <Arrow />
        </>
      ) : (
        placeholder
      )}
    </SmartLink>
  );
}
