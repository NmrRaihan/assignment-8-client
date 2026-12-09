import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import EventCard from "@/components/EventCard";
import SectionHeading from "@/components/SectionHeading";
import { getJoinedEvents } from "@/lib/serverApi";
import type { EventItem } from "@/types/event";

export const metadata: Metadata = {
  title: "Joined Events | Shohay",
};

export default async function JoinedEventsPage() {
  let events: EventItem[] | null = null;
  let failed = false;

  try {
    events = await getJoinedEvents();
  } catch {
    failed = true;
  }

  // Not logged in. The proxy normally catches this before we get here.
  if (!failed && events === null) {
    redirect("/login?redirect=/joined-events");
  }

  const joined = events ?? [];

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <SectionHeading
        eyebrow="Your calendar"
        title="Events you joined"
        subtitle="Sorted by event date."
      />

      <div className="mt-12">
        {failed ? (
          <p className="text-center text-base-content/70">
            We couldn&apos;t load your events just now. Please try again in a
            moment.
          </p>
        ) : joined.length === 0 ? (
          <div className="text-center">
            <p className="text-base-content/70">
              You haven&apos;t joined any events yet.
            </p>
            <Link href="/events" className="btn btn-primary mt-4">
              Browse upcoming events
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {joined.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}