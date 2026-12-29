import { TagList } from "@/components/ui/tag";
import type { EventItem } from "@/content/types";
import { EventDetails } from "./event-details";
import { EventPhotos } from "./event-photos";

type FeaturedEventProps = {
  event: EventItem;
  /** Loads the photo right away. Use for the card at the top of the page. */
  eager?: boolean;
};

export function FeaturedEvent({ event, eager }: FeaturedEventProps) {
  const { photos = [], tags = [] } = event;
  const hasPhotos = photos.length > 0;

  return (
    <article
      className={`card p-4 sm:p-6 md:p-8 ${
        hasPhotos
          ? "grid items-start gap-6 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12"
          : ""
      }`}
    >
      {hasPhotos && <EventPhotos photos={photos} eager={eager} />}

      <div className="min-w-0">
        <ul className="micro flex flex-wrap items-center gap-x-3 gap-y-1.5 text-gray-500">
          <li>
            <span className="inline-block rounded-full bg-ink px-2.5 py-0.5 text-[10px] text-background">
              Featured
            </span>
          </li>
          <li>{event.type}</li>
          <li>{event.role}</li>
        </ul>

        <h2 className="mt-4 text-[1.35rem] leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-[1.6rem]">
          {event.title}
        </h2>

        {event.topic && <p className="mt-2 font-medium">{event.topic}</p>}

        <dl className="mt-5 grid gap-3 border-y border-gray-200 py-4 sm:grid-cols-2">
          <div>
            <dt className="micro text-gray-500">Date &amp; time</dt>
            <dd className="mt-1 font-mono text-[13px]">
              {event.date}
              {event.time && (
                <span className="block text-gray-500">{event.time}</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="micro text-gray-500">Location</dt>
            <dd className="mt-1 font-mono text-[13px]">{event.location}</dd>
          </div>
        </dl>

        <p className="mt-5 max-w-prose text-gray-500">{event.description}</p>

        {tags.length > 0 && (
          <div className="mt-5">
            <TagList tags={tags} />
          </div>
        )}

        <EventDetails event={event} />
      </div>
    </article>
  );
}
