import { TextLink } from "@/components/ui/text-link";
import type { EventItem } from "@/content/types";

/** Optional blocks shared by both event layouts: speakers, write-up, link. */
export function EventDetails({ event }: { event: EventItem }) {
  const { sessions = [], writeup = [], href, title } = event;

  return (
    <>
      {sessions.length > 0 && (
        <div className="mt-6 border-t border-gray-200 pt-5">
          <h3 className="micro text-gray-500">Guest speakers</h3>
          <ul className="mt-3 divide-y divide-gray-200">
            {sessions.map((session) => (
              <li
                key={`${session.speaker}-${session.title}`}
                className="py-3 first:pt-0 last:pb-0"
              >
                <p className="text-[14px] leading-snug">
                  <span className="font-semibold">{session.speaker}</span>
                  <span className="text-gray-500"> — {session.title}</span>
                </p>
                {session.summary && (
                  <p className="mt-1 max-w-prose text-[13px] leading-[1.6] text-gray-500">
                    {session.summary}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {writeup.length > 0 && (
        <div className="mt-6 border-t border-gray-200 pt-5">
          <h3 className="micro text-gray-500">Write-up</h3>
          <div className="mt-3 max-w-prose space-y-3 leading-[1.7] text-gray-500">
            {writeup.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}

      {href && (
        <p className="mt-5">
          <TextLink href={href} label="View event" context={title} />
        </p>
      )}
    </>
  );
}
