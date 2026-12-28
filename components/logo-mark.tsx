/** The codewithluis laptop, drawn in the current text color. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="256 252 512 362"
      fill="currentColor"
      className={className}
    >
      {/* Screen frame, with the display and camera cut out */}
      <path
        fillRule="evenodd"
        d="M324 256H700A28 28 0 0 1 728 284V534A10 10 0 0 1 718 544H306A10 10 0 0 1 296 534V284A28 28 0 0 1 324 256ZM323 286A4 4 0 0 0 319 290V523A4 4 0 0 0 323 527H701A4 4 0 0 0 705 523V290A4 4 0 0 0 701 286ZM505 271A7 7 0 1 0 519 271A7 7 0 1 0 505 271Z"
      />
      {/* </> */}
      <path d="M447 381 454 393 406 421 454 450 447 462 388 429V413ZM536 348H552L485 484H469ZM575 381 567 393 616 421 567 450 575 462 634 429V413Z" />
      {/* Keyboard deck, with the trackpad cut out */}
      <path
        fillRule="evenodd"
        d="M297 556H727Q732 556 735 560L761 588Q766 594 764 601Q761 610 751 610H273Q262 610 259.5 601Q258 594 263 588L289 560Q292 556 297 556ZM473 572Q469 572 467 576L460 590Q459 594 463 594H561Q565 594 564 590L557 576Q555 572 551 572Z"
      />
    </svg>
  );
}
