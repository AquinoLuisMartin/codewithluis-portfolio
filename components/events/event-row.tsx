import type { EventItem } from "@/content/types";
import { EventDetails } from "./event-details";

export function EventRow({ event }: { event: EventItem }) {
  return (
    <article className="grid gap-4 py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
      <div className="micro space-y-1 text-gray-500 md:pt-1">
        <p>{event.date}</p>
        {event.time && <p>{event.time}</p>}
        <p>{event.location}</p>
      </div>

      <div className="min-w-0">
        <ul className="micro flex flex-wrap gap-x-4 gap-y-1 text-gray-500">
          <li>{event.type}</li>
          <li>{event.role}</li>
        </ul>
        <h2 className="mt-2.5 text-[1.2rem] leading-snug font-semibold tracking-[-0.02em] text-balance">
          {event.title}
        </h2>
        {event.topic && (
          <p className="mt-1 text-[14px] font-medium">{event.topic}</p>
        )}
        <p className="mt-2 max-w-prose text-gray-500">{event.description}</p>

        <EventDetails event={event} />
      </div>
    </article>
  );
}
