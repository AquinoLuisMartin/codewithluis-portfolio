import Image from "next/image";
import type { EventItem, SiteContent } from "@/content/site";
import { SectionLabel } from "./section-label";
import { Arrow, SmartLink } from "./smart-link";

function EventMedia({ event }: { event: EventItem }) {
  if (event.images && event.images.length > 0) {
    return (
      <div className="grid gap-3">
        {event.images.map((photo) => (
          <div
            key={photo.src}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gray-200 bg-linear-to-b from-gray-50 to-background shadow-rest transition-[transform,box-shadow] duration-[420ms] ease-settle hover:-translate-y-0.5 hover:shadow-lift"
          >
            <div className="absolute inset-0 transition-transform duration-500 ease-settle hover:scale-[1.03]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 64rem) 22rem, (min-width: 48rem) 18rem, 100vw"
                className="object-cover"
              />
            </div>
            {/* Inset hairline frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[5px] rounded-[11px] border border-gray-200"
            />
          </div>
        ))}
      </div>
    );
  }

  if (!event.image) return null;

  return (
    <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-linear-to-b from-gray-50 to-background shadow-rest transition-[transform,box-shadow] duration-[420ms] ease-settle group-hover/event:-translate-y-0.5 group-hover/event:shadow-lift md:max-w-none">
      <div className="absolute inset-0 transition-transform duration-500 ease-settle group-hover/event:scale-[1.03]">
        <Image
          src={event.image}
          alt={event.imageAlt ?? `${event.title} poster`}
          fill
          sizes="(min-width: 64rem) 22rem, (min-width: 48rem) 18rem, 24rem"
          className="object-cover"
        />
      </div>
      {/* Inset hairline frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[5px] rounded-[11px] border border-gray-200"
      />
    </div>
  );
}

function FeaturedEvent({ event }: { event: EventItem }) {
  const hasMedia =
    Boolean(event.image) || Boolean(event.images && event.images.length > 0);

  return (
    <article
      className={`group/event rounded-2xl border border-gray-200 bg-linear-to-b from-gray-50 to-background p-6 shadow-rest md:p-8 ${
        hasMedia
          ? "grid items-start gap-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12"
          : ""
      }`}
    >
      <EventMedia event={event} />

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

        <h3 className="mt-4 text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] text-balance">
          {event.title}
        </h3>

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

        {event.tags && event.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {event.tags.map((tag, index) => (
              <li
                key={index}
                className="micro rounded-full border border-gray-300 px-2.5 py-0.5 text-[10px] text-gray-500"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {event.sessions && event.sessions.length > 0 && (
          <div className="mt-6 border-t border-gray-200 pt-5">
            <h4 className="micro text-gray-500">Guest speakers</h4>
            <ul className="mt-3 divide-y divide-gray-200">
              {event.sessions.map((session, index) => (
                <li key={index} className="py-3 first:pt-0 last:pb-0">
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

        {event.writeup && event.writeup.length > 0 && (
          <div className="mt-6 border-t border-gray-200 pt-5">
            <h4 className="micro text-gray-500">Write-up</h4>
            <div className="mt-3 max-w-prose space-y-3 text-[15px] leading-[1.7] text-gray-500">
              {event.writeup.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}

        {event.href && (
          <p className="mt-6 text-[13px]">
            <SmartLink
              href={event.href}
              className="group/link inline-flex items-center gap-1.5"
            >
              <span className="underline decoration-ink/25 underline-offset-2 transition-colors duration-200 group-hover/link:decoration-ink">
                View event
              </span>
              <span className="sr-only">: {event.title}</span>
              <Arrow />
            </SmartLink>
          </p>
        )}
      </div>
    </article>
  );
}

function EventRow({ event }: { event: EventItem }) {
  return (
    <li className="grid gap-4 py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
      <div className="micro space-y-1 text-gray-500 md:pt-1">
        <p>{event.date}</p>
        {event.time && <p>{event.time}</p>}
        <p>{event.location}</p>
      </div>

      <div>
        <ul className="micro flex flex-wrap gap-x-4 gap-y-1 text-gray-500">
          <li>{event.type}</li>
          <li>{event.role}</li>
        </ul>
        <h3 className="mt-2.5 text-[1.2rem] leading-snug font-semibold tracking-[-0.02em] text-balance">
          {event.title}
        </h3>
        {event.topic && (
          <p className="mt-1 text-[14px] font-medium">{event.topic}</p>
        )}
        <p className="mt-2 max-w-prose text-gray-500">{event.description}</p>

        {event.sessions && event.sessions.length > 0 && (
          <div className="mt-6 border-t border-gray-200 pt-5">
            <h4 className="micro text-gray-500">Guest speakers</h4>
            <ul className="mt-3 divide-y divide-gray-200">
              {event.sessions.map((session, index) => (
                <li key={index} className="py-3 first:pt-0 last:pb-0">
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

        {event.writeup && event.writeup.length > 0 && (
          <div className="mt-4 max-w-prose space-y-2 border-t border-gray-200 pt-4 text-[14px] leading-[1.7] text-gray-500">
            <p className="micro text-gray-500">Write-up</p>
            {event.writeup.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}

        {event.href && (
          <p className="mt-4 text-[13px]">
            <SmartLink
              href={event.href}
              className="group/link inline-flex items-center gap-1.5"
            >
              <span className="underline decoration-ink/25 underline-offset-2 transition-colors duration-200 group-hover/link:decoration-ink">
                View event
              </span>
              <span className="sr-only">: {event.title}</span>
              <Arrow />
            </SmartLink>
          </p>
        )}
      </div>
    </li>
  );
}

export function Events({ events }: Pick<SiteContent, "events">) {
  const featured = events.filter((event) => event.featured);
  const regular = events.filter((event) => !event.featured);

  return (
    <section
      id="events"
      aria-labelledby="events-title"
      className="container-page py-14"
    >
      <div className="border-t border-gray-200 pt-14">
        <SectionLabel id="events-title" number="04">
          events
        </SectionLabel>

        {featured.length > 0 && (
          <div className="mt-10 space-y-6">
            {featured.map((event, index) => (
              <FeaturedEvent key={`${event.title}-${index}`} event={event} />
            ))}
          </div>
        )}

        {regular.length > 0 && (
          <ul className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
            {regular.map((event, index) => (
              <EventRow key={`${event.title}-${index}`} event={event} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
