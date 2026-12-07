"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import EventForm from "@/components/events/EventForm";
import { createEvent } from "@/lib/eventActions";
import type { EventFormValues } from "@/lib/eventValidation";

export default function CreateEventForm() {
  const router = useRouter();

  async function handleCreate(values: EventFormValues) {
    const result = await createEvent(values);

    if (result.ok) {
      toast.success("Event created successfully!");
      router.push("/events");
      router.refresh();
      return;
    }

    if (result.reason === "invalid") {
      toast.error("Please fix the highlighted fields.");
      return result.errors;
    }

    if (result.reason === "unauthorized") {
      toast.error("Your session has expired. Please log in again.");
      router.push("/login?redirect=/create-event");
      return;
    }

    toast.error(result.message);
  }

  return <EventForm submitLabel="Create event" onSubmit={handleCreate} />;
}