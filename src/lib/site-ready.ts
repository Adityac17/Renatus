/**
 * One-time "the loader has finished" signal.
 * The loader calls markSiteReady(); the hero and smooth scroll wait for it.
 */
let ready = false;
const listeners = new Set<() => void>();

export function markSiteReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((run) => run());
  listeners.clear();
}

export const isSiteReady = () => ready;

/** Runs `callback` once the loader is done, or right away if it already is. Returns a cancel function. */
export function onSiteReady(callback: () => void) {
  if (ready) {
    callback();
    return () => {};
  }
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
