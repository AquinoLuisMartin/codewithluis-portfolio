export function Tag({ children }: { children: string }) {
  return (
    <span className="micro inline-block rounded-full border border-gray-300 px-2.5 py-0.5 text-[10px] text-gray-500">
      {children}
    </span>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="flex">
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
