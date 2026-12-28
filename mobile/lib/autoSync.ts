import { syncAll } from "./drillSync";
import { getUnsynced, localChange } from "./syncState";

/** How long after the last grade or plan change to sync. */
const SETTLE_MS = 5000;

let settle: ReturnType<typeof setTimeout> | undefined;
let holds = 0;

async function syncQuietly(): Promise<void> {
  try {
    await syncAll();
  } catch (e) {
    console.warn("Background sync failed; it will be retried.", e);
  }
}

/** Sync if a change has not been synced yet. Never rejects. */
export async function syncIfUnsynced(): Promise<void> {
  const unsynced = await getUnsynced().catch(() => null);
  if (unsynced) await syncQuietly();
}

/**
 * Stop local changes from starting a sync, so that a session of slow cards does
 * not sync after each one. Returns a function that ends the hold and syncs.
 */
export function holdAutoSync(): () => void {
  holds++;
  clearTimeout(settle);
  return () => {
    holds--;
    syncIfUnsynced();
  };
}

/**
 * Sync now, then after local changes, and whenever the browser comes back online
 * or the page comes back into view. Web only. Returns a function that stops it.
 */
export function startAutoSync(): () => void {
  const unsubscribe = localChange.subscribe(() => {
    if (holds) return;
    clearTimeout(settle);
    settle = setTimeout(syncIfUnsynced, SETTLE_MS);
  });
  const onVisible = () => {
    if (document.visibilityState === "visible") syncIfUnsynced();
  };
  window.addEventListener("online", syncIfUnsynced);
  document.addEventListener("visibilitychange", onVisible);
  syncQuietly();

  return () => {
    clearTimeout(settle);
    unsubscribe();
    window.removeEventListener("online", syncIfUnsynced);
    document.removeEventListener("visibilitychange", onVisible);
  };
}
