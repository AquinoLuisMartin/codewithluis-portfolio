import type { Metadata } from "next";
import { EventRow } from "@/components/events/event-row";
import { FeaturedEvent } from "@/components/events/featured-event";
import { PageShell } from "@/components/layout/page-shell";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: pages.events.label,
  description: pages.events.description,
};

export default function EventsPage() {
  const featured = site.events.filter((event) => event.featured);
  const regular = site.events.filter((event) => !event.featured);

  return (
    <PageShell page={pages.events}>
      <div className="space-y-10">
        {featured.length > 0 && (
          <div className="space-y-6">
            {featured.map((event, index) => (
              <FeaturedEvent
                key={event.title}
                event={event}
                eager={index === 0}
              />
            ))}
          </div>
        )}

        {regular.length > 0 && (
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {regular.map((event) => (
              <EventRow key={event.title} event={event} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
