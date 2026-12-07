"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import FormField from "@/components/auth/FormField";
import { EVENT_TYPES } from "@/lib/constants";
import {
  readEventValues,
  validateEventForm,
  type EventFormValues,
  type FieldErrors,
} from "@/lib/eventValidation";
import { useTomorrow } from "@/lib/useTomorrow";

interface EventFormProps {
  initialValues?: Partial<EventFormValues>;
  submitLabel: string;
  /** Return the server's field errors if it rejected the form. */
  onSubmit: (values: EventFormValues) => Promise<FieldErrors | void>;
}

export default function EventForm({
  initialValues = {},
  submitLabel,
  onSubmit,
}: EventFormProps) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const tomorrow = useTomorrow();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = readEventValues(new FormData(e.currentTarget));

    const found = validateEventForm(values);
    setErrors(found);
    const firstError = Object.values(found)[0];
    if (firstError) {
      toast.error(firstError);
      return;
    }

    setLoading(true);
    const serverErrors = await onSubmit(values);
    setLoading(false);
    if (serverErrors) setErrors(serverErrors);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormField
        id="title"
        name="title"
        label="Event title"
        placeholder="Winter Clothes Distribution"
        defaultValue={initialValues.title}
        error={errors.title}
      />

      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          placeholder="What will happen, who is it for, and what should people bring?"
          defaultValue={initialValues.description}
          aria-invalid={errors.description ? true : undefined}
          className={`textarea w-full ${errors.description ? "textarea-error" : ""}`}
        />
        {errors.description && (
          <p className="mt-1.5 text-sm text-error">{errors.description}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="type" className="mb-1.5 block text-sm font-medium">
            Event type
          </label>
          <select
            id="type"
            name="type"
            defaultValue={initialValues.type ?? ""}
            aria-invalid={errors.type ? true : undefined}
            className={`select w-full ${errors.type ? "select-error" : ""}`}
          >
            <option value="" disabled>
              Choose a type
            </option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.type && <p className="mt-1.5 text-sm text-error">{errors.type}</p>}
        </div>

        <FormField
          id="date"
          name="date"
          label="Event date"
          type="date"
          min={tomorrow || undefined}
          defaultValue={initialValues.date}
          error={errors.date}
        />
      </div>

      <FormField
        id="location"
        name="location"
        label="Location"
        placeholder="Mirpur 10, Dhaka"
        defaultValue={initialValues.location}
        error={errors.location}
      />

      <FormField
        id="thumbnail"
        name="thumbnail"
        label="Thumbnail image link"
        placeholder="https://example.com/photo.jpg"
        defaultValue={initialValues.thumbnail}
        error={errors.thumbnail}
      />

      <button type="submit" disabled={loading} className="btn btn-primary w-full sm:w-auto">
        {loading ? (
          <span className="loading loading-spinner loading-sm" />
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
}