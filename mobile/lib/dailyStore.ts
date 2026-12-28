import AsyncStorage from "@react-native-async-storage/async-storage";
import { recordGrade, type DayLog, type DeckPlan } from "./daily";
import { loadDeck, saveDeck, type Label } from "./drill";

/**
 * Storage for the daily drill. The logic is in daily.ts.
 *
 * The prefix must not be `drill:`: `localDeckIds()` in drillSync.ts treats every
 * key under it as a deck.
 */
const LOG_KEY = "daily:log";
const PLAN_KEY = "daily:plan";

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;

const emptyPlan = (): DeckPlan => ({ active: [], graduated: [], at: 0 });

export async function loadDayLog(): Promise<DayLog> {
  try {
    const raw = await AsyncStorage.getItem(LOG_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: DayLog = {};
    for (const [day, count] of Object.entries(parsed as Record<string, unknown>)) {
      if (DAY_KEY.test(day) && typeof count === "number") out[day] = count;
    }
    return out;
  } catch {
    return {};
  }
}

export async function saveDayLog(log: DayLog): Promise<void> {
  try {
    await AsyncStorage.setItem(LOG_KEY, JSON.stringify(log));
  } catch {
    // As in saveDeck: a storage failure is not worth interrupting a drill for.
  }
}

const stringsIn = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((x) => typeof x === "string") : [];

export async function loadPlan(): Promise<DeckPlan> {
  try {
    const raw = await AsyncStorage.getItem(PLAN_KEY);
    if (!raw) return emptyPlan();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyPlan();
    return {
      active: stringsIn(parsed.active),
      graduated: stringsIn(parsed.graduated),
      at: typeof parsed.at === "number" ? parsed.at : 0,
    };
  } catch {
    return emptyPlan();
  }
}

export async function savePlan(plan: DeckPlan): Promise<void> {
  try {
    await AsyncStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  } catch {
    // See saveDayLog.
  }
}

/** Change the stored plan, starting from what is stored now. */
export async function updatePlan(
  change: (plan: DeckPlan) => DeckPlan,
): Promise<DeckPlan> {
  const next = change(await loadPlan());
  await savePlan(next);
  return next;
}

let lastSave: Promise<unknown> = Promise.resolve();

/**
 * Save one grade: the card's label, and the day log it may count toward.
 * Every drill session goes through here, so a card counts once a day however
 * it is drilled.
 *
 * The deck is read back from storage rather than taken from the caller. Two
 * sessions can be mounted at once, and writing one's copy would drop the
 * other's grades and count its cards twice. Saves run one at a time for the
 * same reason.
 */
export function saveGrade(
  sourceId: string,
  cardKey: string,
  label: Label,
  now: number,
): Promise<DayLog> {
  const save = lastSave.then(async () => {
    const recs = await loadDeck(sourceId);
    const log = recordGrade(await loadDayLog(), recs[cardKey], now);
    await saveDeck(sourceId, { ...recs, [cardKey]: { label, at: now } });
    await saveDayLog(log);
    return log;
  });
  lastSave = save.catch(() => {});
  return save;
}
