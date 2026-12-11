import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import UpdateEventForm from "@/components/events/UpdateEventForm";
import { getEvent } from "@/lib/api";
import { getServerSession } from "@/lib/serverApi";
import type { EventItem } from "@/types/event";

export const metadata: Metadata = {
  title: "Update Event | Shohay",
};

export default async function UpdateEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await getServerSession();
  if (!session) redirect(`/login?redirect=/update-event/${id}`);

  let event: EventItem | null = null;
  let failed = false;
  try {
    event = await getEvent(id);
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-24 text-center">
        <p className="text-base-content/70">
          We couldn&apos;t load this event just now. Please try again in a moment.
        </p>
        <Link href="/manage-events" className="btn btn-primary mt-6">
          Back to your events
        </Link>
      </main>
    );
  }

  if (!event) notFound();

  if (event.createdBy !== session.user.email) {
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">That&apos;s not your event</h1>
        <p className="mt-3 text-base-content/70">
          You can only edit events that you created.
        </p>
        <Link href="/manage-events" className="btn btn-primary mt-6">
          Back to your events
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Edit
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
        Update your event
      </h1>

      <div className="mt-8 rounded-2xl bg-base-200 p-6 ring-1 ring-base-300 sm:p-8">
        <UpdateEventForm event={event} />
      </div>
    </main>
  );
}