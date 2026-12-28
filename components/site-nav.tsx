"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "./logo-mark";
import { SectionLink } from "./section-link";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Work", to: "work" },
  { label: "About", to: "about" },
  { label: "Stack", to: "stack" },
  { label: "Events", to: "events" },
  { label: "Certifications", to: "certifications" },
];

type SiteNavProps = {
  handle: string;
};

export function SiteNav({ handle }: SiteNavProps) {
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  // An open modal would keep the page inert after resizing to desktop.
  useEffect(() => {
    const desktop = matchMedia("(min-width: 48rem)");
    const onChange = () => {
      if (desktop.matches) menu.current?.close();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Main"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-gray-200 bg-background/90 p-1.5 shadow-rest backdrop-blur-md"
      >
        <SectionLink
          to="top"
          aria-label={`${handle}, back to top`}
          className="flex h-9 items-center gap-2.5 rounded-full px-3.5 text-[14px] font-medium"
        >
          <LogoMark className="h-5 w-auto" />
          <span className="hidden md:inline">{handle}</span>
        </SectionLink>

        <ul className="hidden items-center md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <SectionLink
                to={link.to}
                className="flex h-9 items-center rounded-full px-3.5 text-[13px] text-gray-500 transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <ThemeToggle />

        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="micro h-9 cursor-pointer rounded-full px-3 text-gray-500 transition-colors duration-200 hover:text-ink md:hidden"
        >
          Menu
        </button>
      </nav>

      {/* Native dialog: traps focus and closes on Escape by itself. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        className="pointer-events-auto m-0 h-dvh max-h-none w-screen max-w-none bg-background text-ink"
      >
        <div className="flex h-full flex-col px-4 py-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2.5 font-medium">
              <LogoMark className="h-6 w-auto" />
              {handle}
            </span>
            <button
              type="button"
              onClick={closeMenu}
              className="micro h-9 cursor-pointer rounded-full border border-gray-200 px-4 text-gray-500 hover:text-ink"
            >
              Close
            </button>
          </div>

          <ul className="my-auto divide-y divide-gray-200 border-y border-gray-200">
            {[...links, { label: "Contact", to: "contact" }].map(
              (link, index) => (
                <li key={link.to}>
                  <SectionLink
                    to={link.to}
                    onClick={closeMenu}
                    className="flex items-baseline justify-between py-5 font-pixel text-4xl leading-none lowercase"
                  >
                    {link.label}
                    <span aria-hidden className="micro text-gray-500">
                      0{index + 1}
                    </span>
                  </SectionLink>
                </li>
              ),
            )}
          </ul>
        </div>
      </dialog>
    </header>
  );
}
