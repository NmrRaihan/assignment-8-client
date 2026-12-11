"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { deleteEvent } from "@/lib/eventActions";

interface DeleteEventButtonProps {
  eventId: string;
  title: string;
}

export default function DeleteEventButton({ eventId, title }: DeleteEventButtonProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    const result = await deleteEvent(eventId);
    setLoading(false);
    dialogRef.current?.close();

    if (result.ok) {
      toast.success("Event deleted.");
      router.refresh();
      return;
    }
    if (result.reason === "unauthorized") {
      toast.error("Your session has expired. Please log in again.");
      router.push("/login?redirect=/manage-events");
      return;
    }
    toast.error(result.message);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="btn btn-outline btn-error btn-sm"
      >
        Delete
      </button>

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3 className="font-display text-xl font-bold">Delete this event?</h3>
          <p className="py-4 text-base-content/70">
            &ldquo;{title}&rdquo; and everyone&apos;s sign-up for it will be
            removed. This cannot be undone.
          </p>
          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Cancel</button>
            </form>
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="btn btn-error"
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                "Yes, delete"
              )}
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
}