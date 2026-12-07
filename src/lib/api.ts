import { API_URL } from "@/lib/config";
import type { EventItem } from "@/types/event";

export async function getUpcomingEvents(limit?: number): Promise<EventItem[]> {
  const query = limit ? `?limit=${limit}` : "";
  const res = await fetch(`${API_URL}/events${query}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Could not load events (${res.status})`);
  }
  return res.json();
}