"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CheckIcon } from "@/components/icons";
import { useSession } from "@/lib/auth-client";
import { hasJoined, joinEvent } from "@/lib/eventActions";

interface JoinEventButtonProps {
  eventId: string;
  ended: boolean;
}

export default function JoinEventButton({ eventId, ended }: JoinEventButtonProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const userEmail = session?.user.email;
  const [joined, setJoined] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  // When someone is logged in, ask the server whether they already joined.
  useEffect(() => {
    if (!userEmail) return;
    let cancelled = false;
    hasJoined(eventId).then((value) => {
      if (!cancelled) setJoined(value);
    });
    return () => {
      cancelled = true;
    };
  }, [eventId, userEmail]);

  const loginUrl = `/login?redirect=/events/${eventId}`;

  async function handleJoin() {
    if (!userEmail) {
      router.push(loginUrl);
      return;
    }

    setLoading(true);
    const result = await joinEvent(eventId);
    setLoading(false);

    if (result.ok) {
      toast.success("You joined this event. See you there!");
      setJoined(true);
      return;
    }
    if (result.reason === "already") {
      toast("You have already joined this event.");
      setJoined(true);
      return;
    }
    if (result.reason === "unauthorized") {
      toast.error(result.message);
      router.push(loginUrl);
      return;
    }
    toast.error(result.message);
  }

  if (ended) {
    return (
      <button className="btn w-full" disabled>
        This event has ended
      </button>
    );
  }

  if (isPending || (userEmail && joined === null)) {
    return <div className="skeleton h-12 w-full" />;
  }

  if (joined) {
    return (
      <button className="btn btn-success w-full" disabled>
        <CheckIcon className="size-5" />
        You&apos;ve joined this event
      </button>
    );
  }

  return (
    <button onClick={handleJoin} disabled={loading} className="btn btn-primary w-full">
      {loading ? <span className="loading loading-spinner loading-sm" /> : "Join Event"}
    </button>
  );
}