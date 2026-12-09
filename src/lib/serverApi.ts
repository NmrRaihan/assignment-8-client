import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { API_URL } from "@/lib/config";
import type { EventItem } from "@/types/event";

async function getTokenFromServer() {
  const jwtToken = await auth.api.getToken({ headers: await headers() });
  return jwtToken?.token;
}

/** Every event the logged-in user joined. Returns null when nobody is logged in. */
export async function getJoinedEvents(): Promise<EventItem[] | null> {
  const token = await getTokenFromServer();
  if (!token) return null;

  const res = await fetch(`${API_URL}/joined-events`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (res.status === 401) return null;
  if (!res.ok) {
    throw new Error(`Could not load joined events (${res.status})`);
  }
  return res.json();
}