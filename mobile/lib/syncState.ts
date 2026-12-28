import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * What this device remembers about sync, and the signals between sync and the
 * rest of the app. It knows nothing of decks or the network, so both the stores
 * that sync reads and sync itself can import it.
 */

export const WORD_KEY = "drill:syncWord";
export const SYNCED_KEY = "drill:lastSynced";
/** Not under `drill:`, where `localDeckIds()` would take it for a deck. */
const UNSYNCED_KEY = "sync:unsynced";

/** Lowercase and trim. Must stay in step with the API's WORD regex. */
export function normalise(w: string): string {
  return w.trim().toLowerCase();
}

export async function getWord(): Promise<string> {
  return (await AsyncStorage.getItem(WORD_KEY)) ?? "";
}

export async function setWord(w: string): Promise<void> {
  if (w) {
    await AsyncStorage.setItem(WORD_KEY, normalise(w));
    return;
  }
  await AsyncStorage.removeItem(WORD_KEY);
  await AsyncStorage.removeItem(UNSYNCED_KEY);
}

export async function getLastSynced(): Promise<number | null> {
  const raw = await AsyncStorage.getItem(SYNCED_KEY);
  return raw ? Number(raw) : null;
}

export async function setLastSynced(ms: number): Promise<void> {
  await AsyncStorage.setItem(SYNCED_KEY, String(ms));
}

/**
 * The unsynced flag, or null when everything is synced. The value differs each
 * time it is set, so a sync can tell its own changes from ones made since.
 */
export function getUnsynced(): Promise<string | null> {
  return AsyncStorage.getItem(UNSYNCED_KEY);
}

/** Does nothing without a sync word. Never rejects. */
export async function markUnsynced(): Promise<void> {
  try {
    if (!(await getWord())) return;
    await AsyncStorage.setItem(UNSYNCED_KEY, `${Date.now()}-${Math.random()}`);
  } catch {
    // The flag only brings the next sync forward. Every app start syncs anyway.
  }
}

/** Clear the flag, unless something has changed since it was read as `seen`. */
export async function clearUnsynced(seen: string | null): Promise<void> {
  if ((await getUnsynced()) === seen) await AsyncStorage.removeItem(UNSYNCED_KEY);
}

function signal() {
  const listeners = new Set<() => void>();
  return {
    emit: () => listeners.forEach((listener) => listener()),
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}

/** A grade or a plan change was made on this device. */
export const localChange = signal();

/** Sync wrote merged progress to this device. */
export const progressMerged = signal();
