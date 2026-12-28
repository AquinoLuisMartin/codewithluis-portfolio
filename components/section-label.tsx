/** Numbered section heading, e.g. "01 — selected work". */
export function SectionLabel({
  id,
  number,
  children,
}: {
  id: string;
  number: string;
  children: string;
}) {
  return (
    <h2 id={id} className="font-pixel text-lg leading-none text-gray-500">
      {number} — {children}
    </h2>
  );
}
