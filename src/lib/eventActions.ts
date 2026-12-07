import { authedFetch } from "@/lib/clientApi";
import type { EventFormValues, FieldErrors } from "@/lib/eventValidation";

export type ActionResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: FieldErrors }
  | { ok: false; reason: "unauthorized" }
  | { ok: false; reason: "failed"; message: string };

export async function createEvent(values: EventFormValues): Promise<ActionResult> {
  try {
    const res = await authedFetch("/events", {
      method: "POST",
      body: JSON.stringify(values),
    });

    if (!res) return { ok: false, reason: "unauthorized" };
    if (res.ok) return { ok: true };

    const body = await res.json().catch(() => ({}));
    if (res.status === 400) {
      return { ok: false, reason: "invalid", errors: body.errors ?? {} };
    }
    if (res.status === 401) return { ok: false, reason: "unauthorized" };

    return {
      ok: false,
      reason: "failed",
      message: body.msg ?? "Could not create the event. Please try again.",
    };
  } catch {
    return {
      ok: false,
      reason: "failed",
      message: "Could not reach the server. Please check your connection.",
    };
  }
}