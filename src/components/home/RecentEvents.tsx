import { Suspense } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import EventCard from "@/components/EventCard";
import EventCardsSkeleton from "@/components/EventCardsSkeleton";
import SectionHeading from "@/components/SectionHeading";
import { getUpcomingEvents } from "@/lib/api";
import type { EventItem } from "@/types/event";

async function LatestEvents() {
  let events: EventItem[] = [];
  let failed = false;

  try {
    events = await getUpcomingEvents(6);
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <p className="text-center text-base-content/70">
        We couldn&apos;t load the events just now. Please try again in a
        moment.
      </p>
    );
  }

  if (events.length === 0) {
    return (
      <div className="text-center">
        <p className="text-base-content/70">
          No upcoming events yet. Be the first to start one.
        </p>
        <Link href="/create-event" className="btn btn-primary mt-4">
          Create an event
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/events" className="btn btn-outline">
          See all events
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </>
  );
}

export default function RecentEvents() {
  return (
    <section className="bg-base-200 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Happening soon"
          title="Upcoming events near you"
          subtitle="The next six events on the calendar. Pick one and show up."
        />

        <div className="mt-12">
          <Suspense fallback={<EventCardsSkeleton />}>
            <LatestEvents />
          </Suspense>
        </div>
      </div>
    </section>
  );
}