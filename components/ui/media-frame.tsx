import type { ReactNode } from "react";

type MediaFrameProps = {
  /** Sets the aspect ratio, e.g. "aspect-square". */
  className: string;
  children: ReactNode;
};

/** Card for a photo or artwork. Lifts and zooms when its `group` is hovered. */
export function MediaFrame({ className, children }: MediaFrameProps) {
  return (
    <div
      className={`card relative w-full overflow-hidden transition-[translate,box-shadow] duration-[420ms] ease-settle group-hover:-translate-y-0.5 group-hover:shadow-lift ${className}`}
    >
      <div className="absolute inset-0 transition-transform duration-500 ease-settle group-hover:scale-[1.04]">
        {children}
      </div>
      {/* Inset hairline frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[5px] rounded-[11px] border border-ink/10"
      />
    </div>
  );
}
