"use client";

import type { ComponentProps, MouseEvent } from "react";

type SectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  /** The id of the element to scroll to, e.g. "work". */
  to: string;
};

/** Scrolls to a section on this page without adding a hash to the URL. */
export function SectionLink({ to, onClick, ...props }: SectionLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    // Leave "open in new tab" and similar clicks to the browser.
    const modified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const target = document.getElementById(to);
    if (event.defaultPrevented || modified || !target) return;

    event.preventDefault();

    // Move focus too, so Tab continues from the section like a native anchor.
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView();

    // Clean up a hash left over from an old or shared link.
    if (window.location.hash) {
      const { pathname, search } = window.location;
      window.history.replaceState(null, "", pathname + search);
    }
  }

  return (
    <a {...props} href={to === "top" ? "/" : `#${to}`} onClick={handleClick} />
  );
}
