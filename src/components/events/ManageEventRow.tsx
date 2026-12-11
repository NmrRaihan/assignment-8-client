import Link from "next/link";
import DeleteEventButton from "@/components/events/DeleteEventButton";
import { CalendarIcon, MapPinIcon } from "@/components/icons";
import { todayInDhaka } from "@/lib/dates";
import { formatEventDate } from "@/lib/format";
import type { EventItem } from "@/types/event";

export default function ManageEventRow({ event }: { event: EventItem }) {
  const ended = event.date < todayInDhaka();

  return (
    <article className="flex flex-col gap-4 rounded-2xl bg-base-100 p-4 ring-1 ring-base-300 sm:flex-row sm:items-center">
      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-base-300 sm:w-48">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={event.thumbnail} alt={event.title} className="size-full object-cover" />
      </div>

      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-primary">{event.type}</span>
          {ended && <span className="badge badge-neutral">Ended</span>}
        </div>
        <h3 className="truncate font-display text-xl font-bold">{event.title}</h3>
        <p className="flex items-center gap-2 text-sm text-base-content/70">
          <CalendarIcon className="size-4 shrink-0 text-primary" />
          {formatEventDate(event.date)}
        </p>
        <p className="flex items-center gap-2 text-sm text-base-content/70">
          <MapPinIcon className="size-4 shrink-0 text-primary" />
          <span className="truncate">{event.location}</span>
        </p>
      </div>

      <div className="flex flex-wrap gap-2 sm:flex-col">
        <Link href={`/events/${event._id}`} className="btn btn-sm">
          View
        </Link>
        <Link href={`/update-event/${event._id}`} className="btn btn-primary btn-sm">
          Update
        </Link>
        <DeleteEventButton eventId={event._id} title={event.title} />
      </div>
    </article>
  );
}