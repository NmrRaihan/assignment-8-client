"use client";

import { useSyncExternalStore } from "react";
import { tomorrowInDhaka } from "@/lib/dates";

const subscribe = () => () => {};

/**
 * Tomorrow's date for the date picker. It is empty on the server and filled in
 * by the browser, so a page built days ago never shows a stale minimum.
 */
export function useTomorrow() {
  return useSyncExternalStore(subscribe, tomorrowInDhaka, () => "");
}