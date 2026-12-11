import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import ManageEventRow from "@/components/events/ManageEventRow";
import SectionHeading from "@/components/SectionHeading";
import { getMyEvents } from "@/lib/serverApi";
import type { EventItem } from "@/types/event";

export const metadata: Metadata = {
  title: "Manage Events | Shohay",
};

export default async function ManageEventsPage() {
  let events: EventItem[] | null = null;
  let failed = false;

  try {
    events = await getMyEvents();
  } catch {
    failed = true;
  }

  if (!failed && events === null) {
    redirect("/login?redirect=/manage-events");
  }

  const mine = events ?? [];

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-16">
      <SectionHeading
        eyebrow="Your events"
        title="Manage your events"
        subtitle="Edit the details or remove an event you created."
      />

      <div className="mt-12 space-y-4">
        {failed ? (
          <p className="text-center text-base-content/70">
            We couldn&apos;t load your events just now. Please try again in a
            moment.
          </p>
        ) : mine.length === 0 ? (
          <div className="text-center">
            <p className="text-base-content/70">
              You haven&apos;t created any events yet.
            </p>
            <Link href="/create-event" className="btn btn-primary mt-4">
              Create your first event
            </Link>
          </div>
        ) : (
          mine.map((event) => <ManageEventRow key={event._id} event={event} />)
        )}
      </div>
    </main>
  );
}