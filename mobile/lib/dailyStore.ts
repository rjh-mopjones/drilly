import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  activeStandings, drilledBetween, isDayKey, masteryPercent, recordDeckGrade, recordGrade,
  recountHistory, titlesFor, widgetPayload,
  type DayLog, type DeckHistory, type DeckPlan, type DeckResets, type DeckTitles,
  type DrilledDeck, type KnownDeck,
} from "./daily";
import {
  loadDeck, saveDeck, statsFor, type Card, type DeckRecords, type Label,
} from "./drill";
import { serialiser } from "./serialiser";
import { onShellReady, postToShell, shellHas } from "./shell";
import { localChange, markUnsynced, SYNCED_KEY, WORD_KEY } from "./syncState";
import { parseWidgetOptions, type WidgetOptions } from "./widgetOptions";

/**
 * Storage for the daily drill. The logic is in daily.ts.
 *
 * No key here may start with `drill:`: `localDeckIds()` treats every key under it as
 * a deck.
 */
const LOG_KEY = "daily:log";
const HISTORY_KEY = "daily:history";
const PLAN_KEY = "daily:plan";
const TITLES_KEY = "daily:titles";
const RESETS_KEY = "sync:resets";
/** Only on this device, like the titles. */
const STANDINGS_KEY = "daily:standings";
/** Not synced: each device has its own widget. */
const WIDGET_OPTIONS_KEY = "widget:options";

const emptyPlan = (): DeckPlan => ({ active: [], graduated: [], at: 0 });

/**
 * Every read-then-write of labels, the day log, the deck history, the titles, the plan
 * or the resets runs through here, from the screens and from sync alike, so none can write over another's change.
 */
export const updateProgress = serialiser();

/** Keeps what is valid in a stored or synced day log. */
export function parseDayLog(value: unknown): DayLog {
  if (!value || typeof value !== "object") return {};
  const out: DayLog = {};
  for (const [day, count] of Object.entries(value)) {
    if (isDayKey(day) && typeof count === "number") out[day] = count;
  }
  return out;
}

export async function loadDayLog(): Promise<DayLog> {
  try {
    return parseDayLog(JSON.parse((await AsyncStorage.getItem(LOG_KEY)) ?? "null"));
  } catch {
    return {};
  }
}

export async function saveDayLog(log: DayLog): Promise<void> {
  try {
    await AsyncStorage.setItem(LOG_KEY, JSON.stringify(log));
    await postWidget();
  } catch {
    // As in saveDeck: a storage failure is not worth interrupting a drill for.
  }
}

/**
 * Deck ids held locally, read from storage rather than the manifest so a deck
 * whose source has since been renamed or dropped still syncs instead of being
 * silently left behind. One getAllKeys per sync is fine; the
 * per-card-key version this avoids is what would make it expensive.
 */
export async function localDeckIds(): Promise<string[]> {
  const keys = await AsyncStorage.getAllKeys();
  return keys
    .filter((k) => k.startsWith("drill:") && k !== WORD_KEY && k !== SYNCED_KEY)
    .map((k) => k.slice("drill:".length));
}

/** Keeps what is valid in a stored or synced deck history. */
export function parseHistory(value: unknown): DeckHistory {
  if (!value || typeof value !== "object") return {};
  const out: DeckHistory = {};
  for (const [day, stored] of Object.entries(value)) {
    if (!isDayKey(day) || !stored || typeof stored !== "object") continue;
    const decks = Object.entries(stored).filter(([, count]) => Number.isFinite(count));
    out[day] = Object.fromEntries(decks) as DayLog;
  }
  return out;
}

/**
 * The stored history. Until there is one, it is worked out from the labels, so
 * whatever changes labels must load it first and save it, or those days are lost.
 *
 * Unlike the other loaders this rejects if storage cannot be read. Saving over a
 * history that only looked empty would lose it for good.
 */
export async function loadHistory(): Promise<DeckHistory> {
  const raw = await AsyncStorage.getItem(HISTORY_KEY);
  if (raw) {
    try {
      return parseHistory(JSON.parse(raw));
    } catch {
      // Corrupt, so the labels are the only source left.
    }
  }
  const decks: Record<string, DeckRecords> = {};
  for (const id of await localDeckIds()) decks[id] = await loadDeck(id);
  return recountHistory({}, decks);
}

export async function saveHistory(history: DeckHistory): Promise<void> {
  try {
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // See saveDayLog.
  }
}

/** What was drilled from one day to another, both included, as "YYYY-MM-DD". */
export async function loadDrilledBetween(
  from: string,
  to: string,
): Promise<(DrilledDeck & { title: string })[]> {
  const [history, titles] = await Promise.all([loadHistory(), loadTitles()]);
  return drilledBetween(history, from, to)
    .map((deck) => ({ ...deck, title: titles[deck.id] ?? deck.id }));
}

interface DeckCards {
  id: string;
  title: string;
  cards: Card[];
}

/** The decks whose cards have been loaded since the page opened. */
const deckCards = new Map<string, DeckCards>();

/** Call when decks' cards are loaded, so that the widget can show their mastery. */
export function noteDecks(decks: DeckCards[]): void {
  for (const deck of decks) deckCards.set(deck.id, deck);
  updateProgress(postWidget);
}

/**
 * Worked out from the stored labels where the cards are loaded, as on Today, and
 * otherwise as last stored: a page need not load any deck to post to the widget.
 */
async function deckStandings(): Promise<KnownDeck[]> {
  const plan = await loadPlan();
  const loaded = plan.active.flatMap((id) => deckCards.get(id) ?? []);
  const fresh = await Promise.all(
    loaded.map(async ({ id, title, cards }) => ({
      id,
      title,
      pct: masteryPercent(statsFor(cards, await loadDeck(id)).mastery),
    })),
  );
  const standings = activeStandings(plan, fresh, await loadStandings());
  try {
    await AsyncStorage.setItem(STANDINGS_KEY, JSON.stringify(standings));
  } catch {
    // See saveDayLog.
  }
  return standings;
}

export async function loadStandings(): Promise<KnownDeck[]> {
  try {
    const stored = JSON.parse((await AsyncStorage.getItem(STANDINGS_KEY)) ?? "[]");
    return Array.isArray(stored) ? stored.filter((deck) => typeof deck?.id === "string") : [];
  } catch {
    return [];
  }
}

export async function loadWidgetOptions(): Promise<WidgetOptions> {
  try {
    return parseWidgetOptions(
      JSON.parse((await AsyncStorage.getItem(WIDGET_OPTIONS_KEY)) ?? "null"),
    );
  } catch {
    return parseWidgetOptions(null);
  }
}

/** Store a choice and redraw the widget with it. */
export function updateWidgetOptions(patch: Partial<WidgetOptions>): Promise<void> {
  return updateProgress(async () => {
    const options = { ...(await loadWidgetOptions()), ...patch };
    try {
      await AsyncStorage.setItem(WIDGET_OPTIONS_KEY, JSON.stringify(options));
    } catch {
      // See saveDayLog.
    }
    await postWidget();
  });
}

/** Does nothing outside an Android app that has the widget. */
async function postWidget(): Promise<void> {
  if (!shellHas("widget")) return;
  const [log, decks, opts] = await Promise.all([
    loadDayLog(), deckStandings(), loadWidgetOptions(),
  ]);
  const payload = { ...widgetPayload(log, Date.now(), undefined, decks), opts };
  postToShell({ type: "widget", payload });
}

/**
 * Give the widget what is stored at page start, which is all it gets on a day with
 * no grades and no sync. Returns a function that stops waiting for the app.
 */
export function startWidget(): () => void {
  const post = () => updateProgress(postWidget);
  if (shellHas("widget")) post();
  return onShellReady(post);
}

const stringsIn = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((x) => typeof x === "string") : [];

/** Keeps what is valid in a stored or synced plan. */
export function parsePlan(value: unknown): DeckPlan {
  if (!value || typeof value !== "object") return emptyPlan();
  const { active, graduated, at } = value as Partial<Record<keyof DeckPlan, unknown>>;
  return {
    active: stringsIn(active),
    graduated: stringsIn(graduated),
    at: typeof at === "number" ? at : 0,
  };
}

export async function loadPlan(): Promise<DeckPlan> {
  try {
    return parsePlan(JSON.parse((await AsyncStorage.getItem(PLAN_KEY)) ?? "null"));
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

/** Keeps what is valid in stored or synced deck resets. */
export function parseResets(value: unknown): DeckResets {
  if (!value || typeof value !== "object") return {};
  const out: DeckResets = {};
  for (const [id, at] of Object.entries(value)) {
    if (typeof at === "number") out[id] = at;
  }
  return out;
}

export async function loadResets(): Promise<DeckResets> {
  try {
    return parseResets(JSON.parse((await AsyncStorage.getItem(RESETS_KEY)) ?? "null"));
  } catch {
    return {};
  }
}

export async function saveResets(resets: DeckResets): Promise<void> {
  try {
    await AsyncStorage.setItem(RESETS_KEY, JSON.stringify(resets));
  } catch {
    // See saveDayLog.
  }
}

/** Change the stored plan, starting from what is stored now. */
export function updatePlan(
  change: (plan: DeckPlan) => DeckPlan,
): Promise<DeckPlan> {
  return updateProgress(async () => {
    const plan = await loadPlan();
    const next = change(plan);
    if (next.at !== plan.at) await noteLocalChange();
    await savePlan(next);
    await postWidget();
    return next;
  });
}

/** Called before the write, so an app closed between the two still syncs. */
async function noteLocalChange(): Promise<void> {
  await markUnsynced();
  localChange.emit();
}

export async function loadTitles(): Promise<DeckTitles> {
  try {
    const raw = await AsyncStorage.getItem(TITLES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: DeckTitles = {};
    for (const [id, title] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof title === "string") out[id] = title;
    }
    return out;
  } catch {
    return {};
  }
}

async function saveTitles(titles: DeckTitles): Promise<void> {
  try {
    await AsyncStorage.setItem(TITLES_KEY, JSON.stringify(titles));
  } catch {
    // See saveDayLog.
  }
}

/**
 * Store the manifest's titles for the decks in the plan or the history, and return
 * them with the stored ones for decks the manifest lacks: a private deck is not in it
 * offline.
 *
 * Titles stay on this device, outside the plan, and are never deck content. The
 * plan is read back here because a screen under the current one may hold an old
 * copy, which would drop the title of a deck added since.
 */
export function rememberTitles(
  sources: { id: string; title: string }[],
): Promise<DeckTitles> {
  return updateProgress(async () => {
    const [plan, history, stored] = await Promise.all([
      loadPlan(), loadHistory(), loadTitles(),
    ]);
    const drilled = Object.values(history).flatMap(Object.keys);
    const ids = new Set([...plan.active, ...plan.graduated, ...drilled]);
    const titles = titlesFor([...ids], sources, stored);
    await saveTitles(titles);
    return titles;
  });
}

/** For a deck drilled outside the plan, whose title nothing else would store. */
async function rememberDrilledTitle(sourceId: string): Promise<void> {
  const title = deckCards.get(sourceId)?.title;
  if (!title) return;
  const titles = await loadTitles();
  if (titles[sourceId] !== title) await saveTitles({ ...titles, [sourceId]: title });
}

/**
 * Save one grade: the card's label, and the day log and deck history it may count
 * toward.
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
  return updateProgress(async () => {
    await noteLocalChange();
    const recs = await loadDeck(sourceId);
    const log = recordGrade(await loadDayLog(), recs[cardKey], now);
    const history = recordDeckGrade(await loadHistory(), sourceId, recs[cardKey], now);
    await saveDeck(sourceId, { ...recs, [cardKey]: { label, at: now } });
    await saveHistory(history);
    await rememberDrilledTitle(sourceId);
    await saveDayLog(log);
    return log;
  });
}

/**
 * Clear a deck's labels, and record when, so that sync clears them elsewhere. The
 * days it was drilled on stay in the history.
 */
export function resetDeck(sourceId: string, now: number): Promise<void> {
  return updateProgress(async () => {
    await noteLocalChange();
    await saveHistory(await loadHistory());
    await saveResets({ ...(await loadResets()), [sourceId]: now });
    await saveDeck(sourceId, {});
    await postWidget();
  });
}
