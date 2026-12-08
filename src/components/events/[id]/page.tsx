import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JoinEventButton from "@/components/events/JoinEventButton";
import {
  ArrowLeftIcon,
  CalendarIcon,
  MapPinIcon,
  UserIcon,
} from "@/components/icons";
import { getEvent } from "@/lib/api";
import { todayInDhaka } from "@/lib/dates";
import { formatEventDate } from "@/lib/format";
import type { EventItem } from "@/types/event";

export const metadata: Metadata = {
  title: "Event Details | Shohay",
};

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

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
        <Link href="/events" className="btn btn-primary mt-6">
          Back to events
        </Link>
      </main>
    );
  }

  if (!event) notFound();

  const ended = event.date < todayInDhaka();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <Link href="/events" className="btn btn-ghost btn-sm gap-2">
        <ArrowLeftIcon className="size-4" />
        All events
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-base-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={event.thumbnail}
              alt={event.title}
              className="size-full object-cover"
            />
          </div>

          <h2 className="mt-8 font-display text-2xl font-bold">About this event</h2>
          <p className="mt-3 whitespace-pre-line text-base-content/80">
            {event.description}
          </p>
        </div>

        <aside className="lg:col-span-2">
          <div className="space-y-5 rounded-3xl bg-base-200 p-6 ring-1 ring-base-300 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-primary">{event.type}</span>
              {ended && <span className="badge badge-neutral">Ended</span>}
            </div>

            <h1 className="font-display text-3xl font-bold">{event.title}</h1>

            <ul className="space-y-3 text-base-content/80">
              <li className="flex items-center gap-3">
                <CalendarIcon className="size-5 shrink-0 text-primary" />
                {formatEventDate(event.date)}
              </li>
              <li className="flex items-center gap-3">
                <MapPinIcon className="size-5 shrink-0 text-primary" />
                {event.location}
              </li>
              <li className="flex items-center gap-3">
                <UserIcon className="size-5 shrink-0 text-primary" />
                Organised by {event.createdByName ?? "a community member"}
              </li>
            </ul>

            <JoinEventButton eventId={event._id} ended={ended} />

            {!ended && (
              <p className="text-sm text-base-content/60">
                You need to be logged in to join an event.
              </p>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}