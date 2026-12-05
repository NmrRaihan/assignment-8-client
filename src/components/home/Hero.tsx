import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  LeafIcon,
  MapPinIcon,
} from "@/components/icons";
import { EVENT_TYPES } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-base-200 to-base-100">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="badge badge-primary badge-outline gap-2 px-3 py-4 font-medium">
            <LeafIcon className="size-4" />
            Community service events
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
            Small acts. <span className="text-primary">Big change</span> for
            your neighbourhood.
          </h1>

          <p className="mt-5 max-w-xl text-lg text-base-content/70">
            Find a cleanup, a plantation drive or a donation event near you and
            join in with one click, or organise your own and invite people to
            show up.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/events" className="btn btn-primary btn-lg">
              Explore events
              <ArrowRightIcon className="size-5" />
            </Link>
            <Link href="/create-event" className="btn btn-outline btn-lg">
              Start an event
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {EVENT_TYPES.map((type) => (
              <li key={type} className="badge badge-ghost">
                {type}
              </li>
            ))}
          </ul>
        </div>

        {/* A small mock-up of what an event looks like on the site */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-8 -top-8 size-44 rounded-full bg-secondary/30 blur-2xl" />
          <div className="absolute -bottom-10 -right-6 size-52 rounded-full bg-primary/25 blur-2xl" />

          <div className="relative rotate-2 rounded-3xl bg-base-100 p-4 shadow-2xl ring-1 ring-base-300">
            <div className="flex h-44 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-secondary text-primary-content">
              <LeafIcon className="size-20 opacity-90" />
            </div>
            <div className="space-y-3 p-3">
              <span className="badge badge-primary">Cleanup</span>
              <h3 className="font-display text-xl font-bold">
                Lake Side Cleanup Drive
              </h3>
              <p className="flex items-center gap-2 text-sm text-base-content/70">
                <MapPinIcon className="size-4 text-primary" />
                Dhanmondi Lake, Dhaka
              </p>
              <p className="flex items-center gap-2 text-sm text-base-content/70">
                <CalendarIcon className="size-4 text-primary" />
                Every event has a date, a place and a Join button
              </p>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-4 -rotate-3 rounded-2xl bg-secondary px-5 py-3 font-semibold text-secondary-content shadow-lg">
            Join in one click
          </div>
        </div>
      </div>
    </section>
  );
}