import Image from "next/image";
import type { CoverArt, Project } from "@/content/site";

/** A small app window: sidebar, chart and list. */
function InterfaceArt() {
  const points = "150,190 190,168 230,178 270,140 310,150 350,112 390,124 430,88";

  return (
    <>
      <rect x="70" y="52" width="500" height="336" rx="16" className="fill-background stroke-gray-300" />
      <path d="M70 84h500M130 84v304" className="stroke-gray-200" />
      {[90, 104, 118].map((x) => (
        <circle key={x} cx={x} cy="68" r="3.5" className="fill-gray-300" />
      ))}
      {[112, 142, 172, 202].map((y, index) => (
        <rect
          key={y}
          x="90"
          y={y}
          width="20"
          height="20"
          rx="6"
          className={index === 0 ? "fill-ink" : "fill-gray-200"}
        />
      ))}
      <rect x="150" y="104" width="296" height="120" rx="12" className="fill-gray-50 stroke-gray-200" />
      <polyline points={points} className="stroke-ink" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="430" cy="88" r="5" className="fill-ink" />
      <rect x="462" y="104" width="88" height="120" rx="12" className="fill-ink" />
      <path d="M478 128h36M478 200h56" className="stroke-background" strokeWidth="4" strokeLinecap="round" />
      {[244, 288, 332].map((y, index) => (
        <g key={y}>
          <rect x="150" y={y} width="400" height="34" rx="8" className="fill-gray-50 stroke-gray-200" />
          <circle cx="170" cy={y + 17} r="7" className="fill-gray-300" />
          <path
            d={`M188 ${y + 17}h${[150, 110, 176][index]}`}
            className="stroke-gray-300"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d={`M500 ${y + 17}h34`} className="stroke-gray-400" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </>
  );
}

/** Concentric orbits with a node on each ring. */
function OrbitArt() {
  const rings = [
    { r: 56, angle: 320 },
    { r: 104, angle: 200 },
    { r: 152, angle: 35 },
    { r: 200, angle: 150 },
    { r: 248, angle: 340 },
  ];

  return (
    <>
      {rings.map(({ r, angle }, index) => {
        const radians = (angle * Math.PI) / 180;
        const x = Math.round(320 + r * Math.cos(radians));
        const y = Math.round(220 + r * Math.sin(radians));
        return (
          <g key={r}>
            <circle cx="320" cy="220" r={r} className="stroke-gray-300" />
            <path d={`M320 220L${x} ${y}`} className="stroke-gray-200" />
            <circle
              cx={x}
              cy={y}
              r={14 - index}
              className={index % 2 ? "fill-background stroke-gray-400" : "fill-ink"}
            />
          </g>
        );
      })}
      <circle cx="320" cy="220" r="26" className="fill-ink" />
      <circle cx="320" cy="220" r="9" className="fill-background" />
    </>
  );
}

/** Mirrored bars, like a waveform. */
function SignalArt() {
  const bars = Array.from({ length: 37 }, (_, index) => {
    const envelope = Math.sin((Math.PI * (index + 1)) / 38);
    const ripple = 0.45 + 0.55 * Math.abs(Math.sin(index * 0.9));
    return Math.round(18 + 250 * envelope * ripple);
  });

  return (
    <>
      <path d="M56 220h528" className="stroke-gray-300" />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={64 + index * 14}
          y={220 - height / 2}
          width="6"
          height={height}
          rx="3"
          className={index < 21 ? "fill-ink" : "fill-gray-300"}
        />
      ))}
      <path d="M351 60v320" className="stroke-gray-500" strokeDasharray="3 5" />
      <circle cx="351" cy="60" r="5" className="fill-gray-500" />
    </>
  );
}

const art: Record<CoverArt, () => React.ReactNode> = {
  interface: InterfaceArt,
  orbit: OrbitArt,
  signal: SignalArt,
};

export function ProjectCover({ project }: { project: Project }) {
  const Art = art[project.cover];

  return (
    <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-gray-200 bg-linear-to-b from-gray-50 to-background shadow-rest transition-[transform,box-shadow] duration-[420ms] ease-settle group-hover/project:-translate-y-0.5 group-hover/project:shadow-lift">
      <div className="absolute inset-0 transition-transform duration-500 ease-settle group-hover/project:scale-[1.04]">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            fill
            sizes="(min-width: 72rem) 40rem, (min-width: 48rem) 55vw, 100vw"
            className="object-cover"
          />
        ) : (
          <svg aria-hidden viewBox="0 0 640 440" fill="none" className="size-full">
            <Art />
          </svg>
        )}
      </div>
      {/* Inset hairline frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[5px] rounded-[11px] border border-gray-200"
      />
    </div>
  );
}
