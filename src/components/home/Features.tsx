import type { ComponentType, SVGProps } from "react";
import {
  ClipboardCheckIcon,
  HeartIcon,
  PlusCircleIcon,
  SearchIcon,
} from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";

interface Feature {
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const features: Feature[] = [
  {
    title: "Create an event",
    description:
      "Set a title, place and date, add a photo, and your event is live for the whole community to see.",
    Icon: PlusCircleIcon,
  },
  {
    title: "Find what's coming",
    description:
      "Browse every upcoming cleanup, plantation and donation drive. Events that have passed disappear on their own.",
    Icon: SearchIcon,
  },
  {
    title: "Join with one click",
    description:
      "Sign in once, press Join Event, and your spot is saved. No forms and no waiting for approval.",
    Icon: HeartIcon,
  },
  {
    title: "Keep track of it all",
    description:
      "See the events you joined in date order, and edit or remove the ones you created from one page.",
    Icon: ClipboardCheckIcon,
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading
        eyebrow="How it works"
        title="Everything you need to do good, together"
        subtitle="Shohay keeps organising and joining simple, so more time goes into the work itself."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ title, description, Icon }) => (
          <div
            key={title}
            className="rounded-2xl bg-base-200 p-6 ring-1 ring-base-300 transition hover:-translate-y-1 hover:ring-primary"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
            <p className="mt-2 text-sm text-base-content/70">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}