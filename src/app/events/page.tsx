import type { Metadata } from "next";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import SectionHeading from "@/components/SectionHeading";
import { getUpcomingEvents } from "@/lib/api";
import type { EventItem } from "@/types/event";

export const metadata: Metadata = {
  title: "Upcoming Events | Shohay",
};

export default async function EventsPage() {
  let events: EventItem[] = [];
  let failed = false;

  try {
    events = await getUpcomingEvents();
  } catch {
    failed = true;
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <SectionHeading
        eyebrow="Calendar"
        title="Upcoming events"
        subtitle="Every event that has not happened yet, soonest first."
      />

      <div className="mt-12">
        {failed ? (
          <p className="text-center text-base-content/70">
            We couldn&apos;t load the events just now. Please try again in a
            moment.
          </p>
        ) : events.length === 0 ? (
          <div className="text-center">
            <p className="text-base-content/70">
              No upcoming events yet. Be the first to start one.
            </p>
            <Link href="/create-event" className="btn btn-primary mt-4">
              Create an event
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}