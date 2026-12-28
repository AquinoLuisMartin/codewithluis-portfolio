import { Arrow, SmartLink } from "./smart-link";

type ResumeCardProps = {
  caption: string;
  href?: string;
};

export function ResumeCard({ caption, href }: ResumeCardProps) {
  return (
    <SmartLink
      href={href}
      className="group/link block w-full max-w-64"
    >
      <svg
        aria-hidden
        viewBox="0 0 256 300"
        fill="none"
        className="w-full overflow-visible transition-transform duration-[420ms] ease-settle group-hover/link:-translate-y-0.5"
      >
        {/* Back sheet */}
        <g transform="rotate(13 128 150)">
          <rect
            x="42"
            y="28"
            width="172"
            height="236"
            rx="16"
            className="fill-background stroke-gray-200"
          />
        </g>

        {/* Front sheet, with the bottom-right corner folded up */}
        <g transform="rotate(5 128 150)">
          <path
            d="M58 24h140a16 16 0 0 1 16 16v178l-44 44H58a16 16 0 0 1-16-16V40a16 16 0 0 1 16-16Z"
            className="fill-gray-50 stroke-gray-300"
          />
          <path
            d="M170 262c2-14 3-24-2-36 14 3 28 0 46-8Z"
            className="fill-gray-200 stroke-gray-300"
          />

          <rect
            x="80"
            y="48"
            width="96"
            height="24"
            rx="12"
            className="fill-gray-100 stroke-gray-200"
          />
          <circle cx="93" cy="60" r="5" className="fill-gray-400" />
          <path d="M106 60h54" className="stroke-gray-400" strokeWidth="3" strokeLinecap="round" />

          {[96, 126, 156].map((y, index) => (
            <g key={y}>
              <rect
                x="60"
                y={y}
                width="136"
                height="20"
                rx="10"
                className="fill-gray-100 stroke-gray-200"
              />
              <path
                d={`M72 ${y + 10}h${[88, 64, 100][index]}`}
                className="stroke-gray-300"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ))}

          <path
            d="M64 222c8-18 16-24 17-14 1 9-9 18-4 18 6 0 9-16 14-15 4 1-2 13 3 13 6 0 7-11 12-10 4 1 1 9 7 8 8-1 12-5 22-6"
            className="stroke-gray-500"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      <span className="mt-4 flex items-center justify-between gap-4">
        <span>
          <span className="block text-[15px] font-medium">Resume</span>
          <span className="block text-[13px] text-gray-500">{caption}</span>
        </span>
        {href && (
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gray-200 bg-gray-50 text-[13px]">
            <Arrow />
          </span>
        )}
      </span>
    </SmartLink>
  );
}
