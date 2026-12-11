import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { API_URL } from "@/lib/config";
import type { EventItem } from "@/types/event";

async function authedServerFetch(path: string) {
  const jwtToken = await auth.api.getToken({ headers: await headers() });
  const token = jwtToken?.token;
  if (!token) return null;

  return fetch(`${API_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}

/** Returns null when nobody is logged in. */
async function getList(path: string): Promise<EventItem[] | null> {
  const res = await authedServerFetch(path);
  if (!res || res.status === 401) return null;
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }
  return res.json();
}

export const getJoinedEvents = () => getList("/joined-events");
export const getMyEvents = () => getList("/my-events");

export async function getServerSession() {
  return auth.api.getSession({ headers: await headers() });
}