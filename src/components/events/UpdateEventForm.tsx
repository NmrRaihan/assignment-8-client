"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import EventForm from "@/components/events/EventForm";
import { updateEvent } from "@/lib/eventActions";
import type { EventFormValues } from "@/lib/eventValidation";
import type { EventItem } from "@/types/event";

export default function UpdateEventForm({ event }: { event: EventItem }) {
  const router = useRouter();

  async function handleUpdate(values: EventFormValues) {
    const result = await updateEvent(event._id, values);

    if (result.ok) {
      toast.success("Event updated successfully!");
      router.push("/manage-events");
      router.refresh();
      return;
    }

    if (result.reason === "invalid") {
      toast.error("Please fix the highlighted fields.");
      return result.errors;
    }

    if (result.reason === "unauthorized") {
      toast.error("Your session has expired. Please log in again.");
      router.push(`/login?redirect=/update-event/${event._id}`);
      return;
    }

    toast.error(result.message);
  }

  return (
    <EventForm
      submitLabel="Save changes"
      currentDate={event.date}
      initialValues={{
        title: event.title,
        description: event.description,
        type: event.type,
        thumbnail: event.thumbnail,
        location: event.location,
        date: event.date,
      }}
      onSubmit={handleUpdate}
    />
  );
}