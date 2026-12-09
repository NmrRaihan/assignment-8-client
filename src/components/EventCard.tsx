import Link from "next/link";
import { CalendarIcon, MapPinIcon } from "@/components/icons";
import { todayInDhaka } from "@/lib/dates";
import { formatEventDate } from "@/lib/format";
import type { EventItem } from "@/types/event";

export default function EventCard({ event }: { event: EventItem }) {
  const ended = event.date < todayInDhaka();

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-base-100 shadow-sm ring-1 ring-base-300 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full bg-base-300">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.thumbnail}
          alt={event.title}
          className="size-full object-cover"
        />
        <span className="badge badge-primary absolute left-3 top-3 font-medium">
          {event.type}
        </span>
        {ended && (
          <span className="badge badge-neutral absolute right-3 top-3 font-medium">
            Ended
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-1 font-display text-xl font-bold">
          {event.title}
        </h3>

        <div className="space-y-1.5 text-sm text-base-content/70">
          <p className="flex items-center gap-2">
            <MapPinIcon className="size-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{event.location}</span>
          </p>
          <p className="flex items-center gap-2">
            <CalendarIcon className="size-4 shrink-0 text-primary" />
            {formatEventDate(event.date)}
          </p>
        </div>

        <p className="line-clamp-2 text-sm text-base-content/70">
          {event.description}
        </p>

        <Link
          href={`/events/${event._id}`}
          className="btn btn-primary btn-sm mt-auto w-full"
        >
          View Event
        </Link>
      </div>
    </article>
  );
}