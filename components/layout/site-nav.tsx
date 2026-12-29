"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { pageList } from "@/content/pages";
import { LogoMark } from "./logo-mark";
import { ThemeToggle } from "./theme-toggle";

export function SiteNav({ handle }: { handle: string }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  const currentPage = (href: string) =>
    pathname === href ? ("page" as const) : undefined;

  // An open modal would keep the page inert after resizing to desktop.
  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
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
        <Link
          href="/"
          aria-label={`${handle}, home`}
          aria-current={currentPage("/")}
          className="flex h-9 items-center gap-2.5 rounded-full px-3.5 text-[14px] font-medium pointer-coarse:h-11"
        >
          <LogoMark className="h-5 w-auto" />
          <span className="hidden sm:inline">{handle}</span>
        </Link>

        <ul className="hidden items-center lg:flex">
          {pageList.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={currentPage(href)}
                className="flex h-9 items-center rounded-full px-3.5 text-[13px] text-gray-500 transition-colors duration-200 hover:text-ink aria-[current=page]:bg-gray-100 aria-[current=page]:text-ink pointer-coarse:h-11"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <ThemeToggle />

        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="micro h-9 cursor-pointer rounded-full px-3 text-gray-500 transition-colors duration-200 hover:text-ink lg:hidden pointer-coarse:h-11"
        >
          Menu
        </button>
      </nav>

      {/* Native dialog: traps focus and closes on Escape by itself. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        className="pointer-events-auto m-0 h-dvh max-h-none w-full max-w-none bg-background text-ink"
      >
        <div className="flex min-h-full flex-col gap-6 px-4 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={closeMenu}
              aria-label={`${handle}, home`}
              aria-current={currentPage("/")}
              className="flex h-11 items-center gap-2.5 font-medium"
            >
              <LogoMark className="h-6 w-auto" />
              {handle}
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              className="micro h-11 cursor-pointer rounded-full border border-gray-200 px-4 text-gray-500 hover:text-ink"
            >
              Close
            </button>
          </div>

          <ul className="my-auto divide-y divide-gray-200 border-y border-gray-200">
            {pageList.map(({ href, label }, index) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  aria-current={currentPage(href)}
                  className="flex items-baseline justify-between gap-4 py-5 font-pixel text-[clamp(1.625rem,9vw,2.25rem)] leading-none text-gray-500 lowercase aria-[current=page]:text-ink"
                >
                  {label}
                  <span aria-hidden className="micro">
                    0{index + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </header>
  );
}
