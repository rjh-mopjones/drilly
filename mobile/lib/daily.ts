import type { Card, DeckRecords, Label, Record_ } from "./drill";
import type { WidgetOptions } from "./widgetOptions";

/**
 * Daily drill: a quota of cards a day, a streak for meeting it, and decks that
 * graduate once they are known.
 *
 * Everything here is pure. The clock and the randomness are parameters, and
 * drill.ts is imported for its types only, because importing it at runtime pulls
 * in AsyncStorage. Persistence lives in dailyStore.ts.
 */

export const DAILY_QUOTA = 100;
/** Cards in a session started after the quota is met. */
export const EXTRA_BATCH = 50;
/** Share of the day's cards taken from graduated decks. */
export const REVIEW_SHARE = 0.1;
export const MAX_ACTIVE = 4;
export const FREEZES_PER_WEEK = 1;
export const GRADUATION_MASTERY = 0.8;
export const FRESH_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

// ---------------------------------------------------------------------------
// Days
// ---------------------------------------------------------------------------

/** The device-local calendar date, as "YYYY-MM-DD". */
export function dayKey(ts: number): string {
  const d = new Date(ts);
  const year = String(d.getFullYear()).padStart(4, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Whether a string has the shape `dayKey` produces. */
export function isDayKey(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

/**
 * Noon, `days` calendar days before `ts`, or after it if negative. Stepping
 * by calendar day rather than 24 hours keeps a clock change from skipping or
 * repeating a date.
 */
export function daysBefore(ts: number, days: number): number {
  const d = new Date(ts);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - days, 12).getTime();
}

/** The Monday that starts the week containing `ts`. */
export function weekKey(ts: number): string {
  const daysSinceMonday = (new Date(ts).getDay() + 6) % 7;
  return dayKey(daysBefore(ts, daysSinceMonday));
}

// ---------------------------------------------------------------------------
// Day log
// ---------------------------------------------------------------------------

/**
 * Cards graded per local day. Stored instead of a streak counter because two
 * devices cannot merge two counters, but can merge two logs.
 */
export type DayLog = Record<string, number>;

/** `prev` is the card's record from before the grade being counted. */
export function countsTowardToday(prev: Record_ | undefined, now: number): boolean {
  return !prev || dayKey(prev.at) !== dayKey(now);
}

export function recordGrade(
  log: DayLog,
  prev: Record_ | undefined,
  now: number,
): DayLog {
  if (!countsTowardToday(prev, now)) return { ...log };
  const today = dayKey(now);
  return { ...log, [today]: (log[today] ?? 0) + 1 };
}

/** The larger count per day, so merging the same log twice changes nothing. */
export function mergeDayLogs(a: DayLog, b: DayLog): DayLog {
  const out: DayLog = { ...a };
  for (const [day, count] of Object.entries(b)) {
    out[day] = Math.max(out[day] ?? 0, count);
  }
  return out;
}

/**
 * Raise each day to at least the number of cards last graded on it.
 *
 * Two devices that grade different cards on one day each log only their own, and
 * the larger count misses the rest. The merged records hold every card's latest
 * grade, so together they show the cards both devices did.
 */
export function recountLog(log: DayLog, decks: DeckRecords[]): DayLog {
  const graded: DayLog = {};
  for (const { at } of decks.flatMap((recs) => Object.values(recs))) {
    const day = dayKey(at);
    // `at` is 0 when a stored record had none, and synced ones are unchecked.
    if (at <= 0 || !isDayKey(day)) continue;
    graded[day] = (graded[day] ?? 0) + 1;
  }
  return mergeDayLogs(log, graded);
}

// ---------------------------------------------------------------------------
// Deck history
// ---------------------------------------------------------------------------

/**
 * The day log split by deck: cards counted toward each day, by source id. Kept
 * for good, whatever later happens to the deck, because a card's record holds only
 * its latest grade.
 */
export type DeckHistory = Record<string, DayLog>;

/** Counts a card for its deck exactly when `recordGrade` counts it for the day. */
export function recordDeckGrade(
  history: DeckHistory,
  sourceId: string,
  prev: Record_ | undefined,
  now: number,
): DeckHistory {
  if (!countsTowardToday(prev, now)) return history;
  const today = dayKey(now);
  const decks = history[today] ?? {};
  return { ...history, [today]: { ...decks, [sourceId]: (decks[sourceId] ?? 0) + 1 } };
}

/** The larger count per day and deck, so merging the same history twice changes nothing. */
export function mergeHistories(a: DeckHistory, b: DeckHistory): DeckHistory {
  const out: DeckHistory = { ...a };
  for (const [day, decks] of Object.entries(b)) {
    out[day] = mergeDayLogs(out[day] ?? {}, decks);
  }
  return out;
}

/**
 * Raise each day and deck to at least the number of cards last graded then, as
 * `recountLog` does for the day log. Fills in days from before the history was
 * kept, and the cards two devices graded in one deck on one day.
 */
export function recountHistory(
  history: DeckHistory,
  decks: Record<string, DeckRecords>,
): DeckHistory {
  const graded: DeckHistory = {};
  for (const [id, recs] of Object.entries(decks)) {
    for (const [day, count] of Object.entries(recountLog({}, [recs]))) {
      graded[day] = { ...graded[day], [id]: count };
    }
  }
  return mergeHistories(history, graded);
}

export interface DrilledDeck {
  /** Source id. */
  id: string;
  /** Cards counted between the two days. */
  cards: number;
  /** Cards per day, only for days with any. */
  days: DayLog;
}

/** The decks drilled from one day to another, both included, most cards first. */
export function drilledBetween(
  history: DeckHistory,
  from: string,
  to: string,
): DrilledDeck[] {
  const byDeck = new Map<string, DrilledDeck>();
  const days = Object.keys(history).filter((day) => day >= from && day <= to).sort();
  for (const day of days) {
    for (const [id, count] of Object.entries(history[day])) {
      const deck = byDeck.get(id) ?? { id, cards: 0, days: {} };
      deck.cards += count;
      deck.days[day] = count;
      byDeck.set(id, deck);
    }
  }
  return [...byDeck.values()].sort((a, b) => b.cards - a.cards || (a.id < b.id ? -1 : 1));
}

// ---------------------------------------------------------------------------
// Streak
// ---------------------------------------------------------------------------

export interface Streak {
  /** Done days in the current run. Frozen days are not counted. */
  current: number;
  todayCount: number;
  todayDone: boolean;
  /** Missed days a freeze covered inside the current run, newest first. */
  frozenDays: string[];
}

export function streakFor(
  log: DayLog,
  now: number,
  quota: number = DAILY_QUOTA,
): Streak {
  const todayCount = log[dayKey(now)] ?? 0;
  const todayDone = todayCount >= quota;

  let current = todayDone ? 1 : 0;
  const frozenDays: string[] = [];
  // Freezes since the last done day. They only join the streak once an earlier
  // done day is reached, so a freeze can never be the oldest day in it.
  let pendingFreezes: string[] = [];
  const freezesUsed: Record<string, number> = {};

  for (let back = 1; ; back++) {
    const ts = daysBefore(now, back);
    const day = dayKey(ts);

    if ((log[day] ?? 0) >= quota) {
      current++;
      frozenDays.push(...pendingFreezes);
      pendingFreezes = [];
      continue;
    }

    const week = weekKey(ts);
    const used = freezesUsed[week] ?? 0;
    if (used >= FREEZES_PER_WEEK) break;
    freezesUsed[week] = used + 1;
    pendingFreezes.push(day);
  }

  return { current, todayCount, todayDone, frozenDays };
}

export type DayStatus = "done" | "frozen" | "missed" | "today";

export interface DayView {
  day: string;
  count: number;
  status: DayStatus;
}

/** The last 7 local days, oldest first, ending today. */
export function weekView(
  log: DayLog,
  now: number,
  quota: number = DAILY_QUOTA,
): DayView[] {
  const { frozenDays } = streakFor(log, now, quota);
  const today = dayKey(now);

  const statusOf = (day: string, count: number): DayStatus => {
    if (count >= quota) return "done";
    if (day === today) return "today";
    return frozenDays.includes(day) ? "frozen" : "missed";
  };

  return [6, 5, 4, 3, 2, 1, 0].map((back) => {
    const day = dayKey(daysBefore(now, back));
    const count = log[day] ?? 0;
    return { day, count, status: statusOf(day, count) };
  });
}

// ---------------------------------------------------------------------------
// Home-screen widget
// ---------------------------------------------------------------------------

/** What the Android widget stores and draws from. It never works out a streak. */
export interface WidgetPayload {
  v: 1;
  /** The local day the rest was worked out on. */
  day: string;
  count: number;
  quota: number;
  /**
   * The streak on `day` and on each of the next three days if no more cards are
   * done. Three missed days in a row always include two in one week, more than
   * its freeze covers, so from the fourth day on the streak is 0.
   */
  streaks: number[];
  /**
   * For each entry of `streaks`, the seven days ending on its day, oldest first:
   * `d` done, `f` frozen, `m` missed, `t` that day, not done. Added in 0.4.1,
   * after `v` 1 shipped, so an app may not know it and must not require it.
   */
  weeks?: string[];
  /** The active decks whose standing is known, in plan order. Added in 0.4.2. */
  decks?: DeckStanding[];
  /** What the user chose in Settings. Added in 0.4.3. */
  opts?: Partial<WidgetOptions>;
}

export interface DeckStanding {
  title: string;
  /** Mastery, as `masteryPercent` gives it. */
  pct: number;
}

/** Rounded down, so 80 is never shown for a deck still short of the 80% rule. */
export const masteryPercent = (mastery: number) => Math.floor(mastery * 100 + 1e-9);

const DAY_LETTERS: Record<DayStatus, string> = {
  done: "d",
  frozen: "f",
  missed: "m",
  today: "t",
};

export function widgetPayload(
  log: DayLog,
  now: number,
  quota: number = DAILY_QUOTA,
  decks: DeckStanding[] = [],
): WidgetPayload {
  const days = [0, 1, 2, 3].map((ahead) => daysBefore(now, -ahead));
  return {
    v: 1,
    day: dayKey(now),
    count: log[dayKey(now)] ?? 0,
    quota,
    streaks: days.map((day) => streakFor(log, day, quota).current),
    weeks: days.map((day) =>
      weekView(log, day, quota).map((d) => DAY_LETTERS[d.status]).join(""),
    ),
    decks: decks.map(({ title, pct }) => ({ title, pct })),
  };
}

export interface KnownDeck extends DeckStanding {
  /** Source id. */
  id: string;
}

/**
 * The active decks' standings, in plan order: the ones just worked out, or else
 * the last known. A deck with neither is left out.
 */
export function activeStandings(
  plan: DeckPlan,
  fresh: KnownDeck[],
  known: KnownDeck[],
): KnownDeck[] {
  // A synced plan is not checked against the limit.
  return plan.active.slice(0, MAX_ACTIVE).flatMap((id) => {
    const isDeck = (deck: KnownDeck) => deck.id === id;
    return fresh.find(isDeck) ?? known.find(isDeck) ?? [];
  });
}

// ---------------------------------------------------------------------------
// Deck plan
// ---------------------------------------------------------------------------

export interface DeckPlan {
  /** Source ids being drilled now, at most MAX_ACTIVE. */
  active: string[];
  /** Source ids known well enough to only trickle reviews. */
  graduated: string[];
  /** When the plan last changed. Decides which device's plan wins a merge. */
  at: number;
}

const without = (ids: string[], id: string) => ids.filter((x) => x !== id);

export function addActive(plan: DeckPlan, id: string, now: number): DeckPlan {
  if (plan.active.includes(id) || plan.active.length >= MAX_ACTIVE) {
    return { ...plan };
  }
  return {
    active: [...plan.active, id],
    graduated: without(plan.graduated, id),
    at: now,
  };
}

export function removeActive(plan: DeckPlan, id: string, now: number): DeckPlan {
  if (!plan.active.includes(id)) return { ...plan };
  return { ...plan, active: without(plan.active, id), at: now };
}

/** Move an active deck to graduated. */
export function graduate(plan: DeckPlan, id: string, now: number): DeckPlan {
  if (!plan.active.includes(id)) return { ...plan };
  return {
    active: without(plan.active, id),
    graduated: [...without(plan.graduated, id), id],
    at: now,
  };
}

/** Deck titles by source id. */
export type DeckTitles = Record<string, string>;

/**
 * A title for each of the decks: the manifest's, or the one stored when the deck
 * was last in it. Other decks are dropped.
 */
export function titlesFor(
  ids: string[],
  sources: { id: string; title: string }[],
  stored: DeckTitles,
): DeckTitles {
  const out: DeckTitles = {};
  for (const id of ids) {
    const title = sources.find((s) => s.id === id)?.title ?? stored[id];
    if (title) out[id] = title;
  }
  return out;
}

/** The newer plan wins whole: a blend of two could exceed MAX_ACTIVE. */
export function mergePlans(a: DeckPlan, b: DeckPlan): DeckPlan {
  return b.at > a.at ? { ...b } : { ...a };
}

// ---------------------------------------------------------------------------
// Deck resets
// ---------------------------------------------------------------------------

/**
 * When each deck was last reset, by source id. Clearing the labels is not enough:
 * the next sync would bring them back from the other side.
 */
export type DeckResets = Record<string, number>;

/** The later reset per deck. */
export function mergeResets(a: DeckResets, b: DeckResets): DeckResets {
  const out: DeckResets = { ...a };
  for (const [id, at] of Object.entries(b)) {
    out[id] = Math.max(out[id] ?? at, at);
  }
  return out;
}

/** Drops the records graded at or before the deck's reset. */
export function recordsSince(
  recs: DeckRecords,
  resetAt: number | undefined,
): DeckRecords {
  if (resetAt === undefined) return recs;
  return Object.fromEntries(
    Object.entries(recs).filter(([, r]) => r.at > resetAt),
  );
}

// ---------------------------------------------------------------------------
// Graduation
// ---------------------------------------------------------------------------

/**
 * Only the records whose card still exists. A retitled question leaves its old
 * record behind, and one marked hard would block graduation for good.
 */
export function recordsFor(cards: Card[], recs: DeckRecords): DeckRecords {
  return Object.fromEntries(
    cards.filter((c) => recs[c.key]).map((c) => [c.key, recs[c.key]]),
  );
}

export interface GraduationStatus {
  graduated: boolean;
  rules: {
    allSeen: boolean;
    noHard: boolean;
    mastery: boolean;
    fresh: boolean;
  };
  /** 0..1, the same formula as `statsFor` in drill.ts. */
  mastery: number;
}

/** `total` is how many cards the deck has, graded or not. */
export function graduationStatus(
  total: number,
  recs: DeckRecords,
  now: number,
): GraduationStatus {
  const records = Object.values(recs);
  const countOf = (label: Label) => records.filter((r) => r.label === label).length;
  const mastery =
    total === 0 ? 0 : (countOf("easy") + 0.5 * countOf("medium")) / total;

  const rules = {
    allSeen: total > 0 && records.length >= total,
    noHard: countOf("hard") === 0,
    mastery: mastery >= GRADUATION_MASTERY,
    fresh: records.every((r) => now - r.at <= FRESH_DAYS * DAY_MS),
  };
  const graduated = rules.allSeen && rules.noHard && rules.mastery && rules.fresh;
  return { graduated, rules, mastery };
}

// ---------------------------------------------------------------------------
// Daily queue
// ---------------------------------------------------------------------------

/** What a session started now should hold: the rest of the quota, or extra. */
export function sessionSize(
  todayCount: number,
  quota: number = DAILY_QUOTA,
): number {
  return todayCount < quota ? quota - todayCount : EXTRA_BATCH;
}

export interface DailyDeck {
  sourceId: string;
  cards: Card[];
  recs: DeckRecords;
}

export interface QueuedCard {
  sourceId: string;
  card: Card;
}

export interface DailyQueueInput {
  active: DailyDeck[];
  graduated: DailyDeck[];
  /** Cards still owed today. */
  size: number;
  /** Whether graduated decks contribute review cards. */
  trickle: boolean;
  now: number;
  /** Returns a number in [0, 1), like Math.random. */
  rng: () => number;
}

const REGRADE_ORDER: Record<Label, number> = { hard: 0, medium: 1, easy: 2 };

/**
 * Deal `slots` one at a time round the groups, skipping any that are full.
 * Whatever a short group cannot use therefore goes to the others.
 */
function splitEvenly(slots: number, capacities: number[]): number[] {
  const shares = capacities.map(() => 0);
  const available = capacities.reduce((sum, n) => sum + n, 0);
  let left = Math.min(slots, available);
  while (left > 0) {
    for (let i = 0; i < capacities.length && left > 0; i++) {
      if (shares[i] >= capacities[i]) continue;
      shares[i]++;
      left--;
    }
  }
  return shares;
}

function cardsLeftToday(deck: DailyDeck, now: number): Card[] {
  return deck.cards.filter((c) => countsTowardToday(deck.recs[c.key], now));
}

/** Graded cards from every graduated deck, longest-unreviewed first. */
function pickReviews(decks: DailyDeck[], slots: number, now: number): QueuedCard[] {
  return decks
    .flatMap((deck) =>
      cardsLeftToday(deck, now)
        .filter((card) => deck.recs[card.key])
        .map((card) => ({
          sourceId: deck.sourceId,
          card,
          at: deck.recs[card.key].at,
        })),
    )
    .sort((a, b) => a.at - b.at)
    .slice(0, slots)
    .map(({ sourceId, card }) => ({ sourceId, card }));
}

/**
 * Half unseen cards, half re-grades, so a pile of hard cards cannot starve new
 * ones or the other way round.
 */
function pickFromActive(deck: DailyDeck, slots: number, now: number): QueuedCard[] {
  const { sourceId, recs } = deck;
  const cards = cardsLeftToday(deck, now);
  const unseen = cards.filter((c) => !recs[c.key]);
  const regrades = cards
    .filter((c) => recs[c.key])
    .sort((a, b) => {
      const ra = recs[a.key];
      const rb = recs[b.key];
      return REGRADE_ORDER[ra.label] - REGRADE_ORDER[rb.label] || ra.at - rb.at;
    });

  const [unseenSlots, regradeSlots] = splitEvenly(slots, [
    unseen.length,
    regrades.length,
  ]);
  return [
    ...unseen.slice(0, unseenSlots),
    ...regrades.slice(0, regradeSlots),
  ].map((card) => ({ sourceId, card }));
}

/** Fisher-Yates with an injected rng; the one in drill.ts uses Math.random. */
function shuffleWith<T>(xs: T[], rng: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * The cards to drill next. Stateless: rebuilt from the records each time and
 * never stored, so it cannot disagree with them.
 */
export function buildDailyQueue({
  active,
  graduated,
  size,
  trickle,
  now,
  rng,
}: DailyQueueInput): QueuedCard[] {
  if (size <= 0) return [];

  const capacities = active.map((deck) => cardsLeftToday(deck, now).length);
  const activeCapacity = capacities.reduce((sum, n) => sum + n, 0);

  // Reviews get their share, and any slots the active decks cannot fill.
  const reviewSlots = Math.max(
    Math.round(size * REVIEW_SHARE),
    size - activeCapacity,
  );
  const reviews = trickle ? pickReviews(graduated, reviewSlots, now) : [];

  const shares = splitEvenly(size - reviews.length, capacities);
  const fromActive = active.flatMap((deck, i) => pickFromActive(deck, shares[i], now));

  return shuffleWith([...reviews, ...fromActive], rng);
}
