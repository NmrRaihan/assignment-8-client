import type { Metadata } from "next";
import CreateEventForm from "@/components/events/CreateEventForm";

export const metadata: Metadata = {
  title: "Create Event | Shohay",
};

export default function CreateEventPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Organise
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
        Create a new event
      </h1>
      <p className="mt-3 text-base-content/70">
        Tell people what is happening, where and when. Your event goes live on
        the Upcoming Events page as soon as you save it.
      </p>

      <div className="mt-8 rounded-2xl bg-base-200 p-6 ring-1 ring-base-300 sm:p-8">
        <CreateEventForm />
      </div>
    </main>
  );
}