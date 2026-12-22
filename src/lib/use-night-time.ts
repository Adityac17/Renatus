import { useSyncExternalStore } from "react";

const NIGHT_STARTS = 20;
const NIGHT_ENDS = 6;

function readNightTime() {
  const params = new URLSearchParams(window.location.search);
  const now = new Date();
  const hour = now.getHours();
  const isNight =
    params.has("night") || (!params.has("day") && (hour >= NIGHT_STARTS || hour < NIGHT_ENDS));
  return isNight ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : null;
}

// Read once per page load, so the headline never changes under the visitor.
let cached: string | null | undefined;
const getSnapshot = () => (cached === undefined ? (cached = readNightTime()) : cached);
const getServerSnapshot = () => null;
const subscribe = () => () => {};

/** The visitor's local time ("9:41 PM") between 8pm and 6am, otherwise null. */
export function useNightTime() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
