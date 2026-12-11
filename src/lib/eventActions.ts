import { authedFetch } from "@/lib/clientApi";
import type { EventFormValues, FieldErrors } from "@/lib/eventValidation";

const NETWORK_ERROR = "Could not reach the server. Please check your connection.";

export type ActionResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: FieldErrors }
  | { ok: false; reason: "unauthorized" }
  | { ok: false; reason: "failed"; message: string };

async function submitEvent(
  path: string,
  method: "POST" | "PUT",
  values: EventFormValues,
  failMessage: string,
): Promise<ActionResult> {
  try {
    const res = await authedFetch(path, { method, body: JSON.stringify(values) });

    if (!res) return { ok: false, reason: "unauthorized" };
    if (res.ok) return { ok: true };

    const body = await res.json().catch(() => ({}));
    if (res.status === 400) {
      return { ok: false, reason: "invalid", errors: body.errors ?? {} };
    }
    if (res.status === 401) return { ok: false, reason: "unauthorized" };

    return { ok: false, reason: "failed", message: body.msg ?? failMessage };
  } catch {
    return { ok: false, reason: "failed", message: NETWORK_ERROR };
  }
}

export const createEvent = (values: EventFormValues) =>
  submitEvent("/events", "POST", values, "Could not create the event. Please try again.");

export const updateEvent = (id: string, values: EventFormValues) =>
  submitEvent(`/events/${id}`, "PUT", values, "Could not update the event. Please try again.");

export type DeleteResult =
  | { ok: true }
  | { ok: false; reason: "unauthorized" | "failed"; message: string };

export async function deleteEvent(id: string): Promise<DeleteResult> {
  try {
    const res = await authedFetch(`/events/${id}`, { method: "DELETE" });

    if (!res || res.status === 401) {
      return { ok: false, reason: "unauthorized", message: "Please log in again." };
    }
    if (res.ok) return { ok: true };

    const body = await res.json().catch(() => ({}));
    return {
      ok: false,
      reason: "failed",
      message: body.msg ?? "Could not delete the event. Please try again.",
    };
  } catch {
    return { ok: false, reason: "failed", message: NETWORK_ERROR };
  }
}

export type JoinResult =
  | { ok: true }
  | { ok: false; reason: "unauthorized" | "already" | "failed"; message: string };

export async function joinEvent(eventId: string): Promise<JoinResult> {
  try {
    const res = await authedFetch(`/events/${eventId}/join`, { method: "POST" });

    if (!res || res.status === 401) {
      return { ok: false, reason: "unauthorized", message: "Please log in to join this event." };
    }
    if (res.ok) return { ok: true };

    const body = await res.json().catch(() => ({}));
    if (res.status === 409) {
      return {
        ok: false,
        reason: "already",
        message: body.msg ?? "You have already joined this event.",
      };
    }
    return {
      ok: false,
      reason: "failed",
      message: body.msg ?? "Could not join the event. Please try again.",
    };
  } catch {
    return { ok: false, reason: "failed", message: NETWORK_ERROR };
  }
}

/** Has the logged-in user already joined this event? */
export async function hasJoined(eventId: string): Promise<boolean> {
  try {
    const res = await authedFetch(`/events/${eventId}/joined`);
    if (!res || !res.ok) return false;
    const body = await res.json();
    return body.joined === true;
  } catch {
    return false;
  }
}