import { EVENT_TYPES } from "@/lib/constants";
import { todayInDhaka } from "@/lib/dates";

export interface EventFormValues {
  title: string;
  description: string;
  type: string;
  thumbnail: string;
  location: string;
  date: string;
}

export type FieldErrors = Partial<Record<keyof EventFormValues, string>>;

export function readEventValues(form: FormData): EventFormValues {
  const get = (key: keyof EventFormValues) =>
    String(form.get(key) ?? "").trim();
  return {
    title: get("title"),
    description: get("description"),
    type: get("type"),
    thumbnail: get("thumbnail"),
    location: get("location"),
    date: get("date"),
  };
}

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// The server checks the same rules again, because it can never trust the browser.
export function validateEventForm(
  values: EventFormValues,
  currentDate?: string,
): FieldErrors {
  const errors: FieldErrors = {};

  if (values.title.length < 3 || values.title.length > 100) {
    errors.title = "Title must be 3 to 100 characters.";
  }
  if (values.description.length < 20 || values.description.length > 1000) {
    errors.description = "Description must be 20 to 1000 characters.";
  }
  if (!EVENT_TYPES.includes(values.type)) {
    errors.type = "Please choose an event type.";
  }
  if (!isHttpUrl(values.thumbnail)) {
    errors.thumbnail =
      "Please enter a valid image link starting with http:// or https://";
  }
  if (values.location.length < 3 || values.location.length > 120) {
    errors.location = "Location must be 3 to 120 characters.";
  }

  if (!isRealDate(values.date)) {
    errors.date = "Please choose a valid date.";
  } else if (values.date <= todayInDhaka() && values.date !== currentDate) {
    errors.date = "The event date must be in the future.";
  }

  return errors;
}
