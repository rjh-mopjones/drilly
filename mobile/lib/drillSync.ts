import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  mergeDayLogs, mergePlans, mergeResets, recordsSince, recountLog,
  type DayLog, type DeckPlan, type DeckResets,
} from "./daily";
import {
  loadDayLog, loadPlan, loadResets, parseDayLog, parsePlan, parseResets,
  saveDayLog, savePlan, saveResets, updateProgress,
} from "./dailyStore";
import { loadDeck, saveDeck, type DeckRecords, type Record_ } from "./drill";
import { serialiser } from "./serialiser";
import {
  clearUnsynced, getUnsynced, getWord, markUnsynced, normalise, progressMerged,
  setLastSynced, setWord, SYNCED_KEY, WORD_KEY,
} from "./syncState";

/**
 * Sync Drill progress, the day log, the deck plan and deck resets under a memorable word.
 *
 * The word is the only credential. It is normalised on every path so that
 * "Cache-Coherence" and " cache-coherence " are the same account rather than
 * two, which would otherwise be a silent way to lose your progress.
 */

export const MIN_WORD = 8;
/** A request that never settles would hold up every later sync. */
const TIMEOUT_MS = 30_000;

export function wordError(w: string): string | null {
  const n = normalise(w);
  if (n.length === 0) return null;
  if (n.length < MIN_WORD) return `${MIN_WORD - n.length} more character${MIN_WORD - n.length === 1 ? "" : "s"}`;
  if (!/^[a-z0-9][a-z0-9-]*$/.test(n)) return "Letters, numbers and hyphens only";
  return null;
}

export interface Remote {
  exists: boolean;
  cards?: number;
  data?: Record<string, Record_>;
  /** Missing until a version of the app with the daily drill has synced. */
  daily?: { log?: unknown; plan?: unknown; resets?: unknown };
}

interface Progress {
  decks: Record<string, DeckRecords>;
  log: DayLog;
  plan: DeckPlan;
  resets: DeckResets;
}

async function call(path: string, init?: RequestInit): Promise<Response> {
  const abort = new AbortController();
  setTimeout(() => abort.abort(), TIMEOUT_MS);
  return fetch(path, {
    ...init,
    signal: abort.signal,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
}

/** Does this word already hold progress? Doubles as the taken-check. */
export async function lookup(word: string): Promise<Remote> {
  const res = await call(`/api/drill-sync?word=${encodeURIComponent(normalise(word))}`);
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Lookup failed");
  return res.json();
}

async function push(
  word: string,
  { decks, log, plan, resets }: Progress,
): Promise<void> {
  // One flat map across every deck: `sourceId::cardKey`. Flat keeps the merge
  // a single pass and the payload small.
  const flat: Record<string, Record_> = {};
  for (const [sourceId, recs] of Object.entries(decks)) {
    for (const [k, v] of Object.entries(recs)) flat[`${sourceId}::${k}`] = v;
  }
  const res = await call("/api/drill-sync", {
    method: "POST",
    body: JSON.stringify({
      word: normalise(word),
      data: flat,
      daily: { log, plan, resets },
    }),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Sync failed");
}

/** Split a flat remote blob back into per-source records. */
function explode(flat: Record<string, Record_>): Record<string, DeckRecords> {
  const out: Record<string, DeckRecords> = {};
  for (const [k, v] of Object.entries(flat)) {
    const i = k.indexOf("::");
    if (i < 0) continue;
    const sourceId = k.slice(0, i);
    (out[sourceId] ??= {})[k.slice(i + 2)] = v;
  }
  return out;
}

/** Last write wins per card, so two devices converge instead of clobbering. */
function mergeRecords(mine: DeckRecords, theirs: DeckRecords): DeckRecords {
  const out: DeckRecords = { ...theirs };
  for (const [k, v] of Object.entries(mine)) {
    const t = out[k];
    if (!t || v.at >= t.at) out[k] = v;
  }
  return out;
}

/**
 * Deck ids held locally, read from storage rather than the manifest so a deck
 * whose source has since been renamed or dropped still syncs instead of being
 * silently left behind. One getAllKeys per sync is fine; the
 * per-card-key version this avoids is what would make it expensive.
 */
async function localDeckIds(): Promise<string[]> {
  const keys = await AsyncStorage.getAllKeys();
  return keys
    .filter((k) => k.startsWith("drill:") && k !== WORD_KEY && k !== SYNCED_KEY)
    .map((k) => k.slice("drill:".length));
}

/**
 * `merge` keeps the newer of each side. `replace` drops this device's labels and
 * resets for the remote ones, and its log and plan too when the remote has them.
 */
export type Strategy = "merge" | "replace";

/** Combine the pulled progress with what is stored here, and store the result. */
async function mergeIntoLocal(remote: Remote, strategy: Strategy): Promise<Progress> {
  const replace = strategy === "replace";
  const theirs = explode(remote.data ?? {});
  const theirResets = parseResets(remote.daily?.resets);
  // Under `replace` a reset made here must not empty the deck being loaded.
  const resets = replace ? theirResets : mergeResets(await loadResets(), theirResets);
  const decks: Record<string, DeckRecords> = {};
  for (const id of new Set([...(await localDeckIds()), ...Object.keys(theirs)])) {
    const mine = replace ? {} : await loadDeck(id);
    decks[id] = mergeRecords(
      recordsSince(mine, resets[id]),
      recordsSince(theirs[id] ?? {}, resets[id]),
    );
    await saveDeck(id, decks[id]);
  }

  let log = await loadDayLog();
  let plan = await loadPlan();
  if (remote.daily) {
    const theirLog = parseDayLog(remote.daily.log);
    const theirPlan = parsePlan(remote.daily.plan);
    log = replace ? theirLog : mergeDayLogs(log, theirLog);
    plan = replace ? theirPlan : mergePlans(plan, theirPlan);
  }
  log = recountLog(log, Object.values(decks));
  await savePlan(plan);
  // After the labels and the plan, because it also updates the widget from them.
  await saveDayLog(log);
  await saveResets(resets);
  return { decks, log, plan, resets };
}

/**
 * Two-way sync: pull, merge, then write the merged result to BOTH sides.
 *
 * It is deliberately not a bare push. Push alone is last-write-wins per
 * *device*: grade on the laptop, then refresh on the phone, and the phone's
 * copy — which never saw those cards — would overwrite every one of them.
 * Merging first means the two converge, which is the whole point of the
 * timestamp already stored on each label.
 *
 * Only the merge holds up local saves, never the network. A grade made during
 * the pull is read by the merge. One made later is saved on top of the merge,
 * and sets the unsynced flag to a new value, so this sync leaves it set.
 */
async function syncWord(word: string, strategy: Strategy): Promise<{ cards: number }> {
  const remote = await lookup(word);
  const { seen, merged } = await updateProgress(async () => ({
    seen: await getUnsynced(),
    merged: await mergeIntoLocal(remote, strategy),
  }));
  progressMerged.emit();
  await push(word, merged);
  await setLastSynced(Date.now());
  await updateProgress(() => clearUnsynced(seen));
  const cards = Object.values(merged.decks).reduce(
    (n, recs) => n + Object.keys(recs).length,
    0,
  );
  return { cards };
}

const oneSyncAtATime = serialiser();
let waiting: Promise<{ cards: number } | null> | null = null;

/**
 * Sync under this device's word. Both the automatic sync and the refresh and
 * "Sync now" buttons run this. Calls made while a sync is running share one
 * follow-up.
 *
 * Returns null when no word is set. Drill is ephemeral by default and must not
 * touch the network in that state.
 */
export function syncAll(): Promise<{ cards: number } | null> {
  waiting ??= oneSyncAtATime(async () => {
    waiting = null;
    const word = await getWord();
    if (!word) return null;
    try {
      return await syncWord(word, "merge");
    } catch (e) {
      await updateProgress(markUnsynced);
      throw e;
    }
  });
  return waiting;
}

/** Sync under a new word, and keep it as this device's word if that works. */
export function connect(word: string, strategy: Strategy): Promise<{ cards: number }> {
  return oneSyncAtATime(async () => {
    const result = await syncWord(word, strategy);
    await setWord(word);
    return result;
  });
}
