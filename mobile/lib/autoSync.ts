import { syncAll } from "./drillSync";
import { getUnsynced, localChange } from "./syncState";

/** How long after the last grade or plan change to sync. */
const SETTLE_MS = 5000;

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
 * Sync now, then after local changes, and whenever the browser comes back online
 * or the page comes back into view. Web only. Returns a function that stops it.
 */
export function startAutoSync(): () => void {
  let settle: ReturnType<typeof setTimeout> | undefined;
  const unsubscribe = localChange.subscribe(() => {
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
