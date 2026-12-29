import {
  DAILY_QUOTA, dayKey, daysBefore, drilledBetween, masteryPercent, streakFor, weekKey,
  type DayLog, type DeckHistory, type DeckPlan, type DeckTitles, type KnownDeck,
} from "./daily";
import { statsFromRecords } from "./deckStats";
import type { DeckRecords } from "./drill";

/**
 * The sums behind /today/stats. Pure, like daily.ts, whose rules it uses for the
 * quota, the streak and freezes.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Noon on a day, so that a clock change cannot move it to another date. */
export function dayTime(day: string): number {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date, 12).getTime();
}

/** How many days there are from one to another, both included. */
const daysFrom = (from: string, to: string) =>
  Math.round((dayTime(to) - dayTime(from)) / DAY_MS) + 1;

const sum = (xs: number[]) => xs.reduce((total, x) => total + x, 0);

/**
 * The days with cards, oldest first. A day still to come, logged before flying west
 * or setting the clock back, is left out.
 */
function drilledDays(log: DayLog, now: number): [day: string, count: number][] {
  const today = dayKey(now);
  return Object.entries(log)
    .filter(([day, count]) => count > 0 && day <= today)
    .sort(([a], [b]) => (a < b ? -1 : 1));
}

/** The first day with cards, or null if there is none. */
export const firstDrilled = (log: DayLog, now: number): string | null =>
  drilledDays(log, now)[0]?.[0] ?? null;

// ---------------------------------------------------------------------------
// Totals
// ---------------------------------------------------------------------------

export interface Overview {
  total: number;
  streak: number;
  longest: number;
  daysHit: number;
  daysDrilled: number;
  /** Cards a day over the days with any. */
  average: number;
  best: { day: string; count: number };
}

/** Null before the first card. */
export function overview(log: DayLog, now: number): Overview | null {
  const days = drilledDays(log, now);
  if (days.length === 0) return null;
  const total = sum(days.map(([, count]) => count));
  const [day, count] = days.reduce((best, d) => (d[1] > best[1] ? d : best));
  return {
    total,
    streak: streakFor(log, now).current,
    longest: longestStreak(log, now),
    daysHit: days.filter(([, n]) => n >= DAILY_QUOTA).length,
    daysDrilled: days.length,
    average: Math.round(total / days.length),
    best: { day, count },
  };
}

/** The done days that the next day did not follow with another, newest first. */
function runEnds(log: DayLog, now: number): string[] {
  const today = dayKey(now);
  const done = (day: string) => (log[day] ?? 0) >= DAILY_QUOTA;
  return drilledDays(log, now)
    .map(([day]) => day)
    .filter((day) => done(day) && (day === today || !done(dayKey(daysBefore(dayTime(day), -1)))))
    .reverse();
}

/**
 * The most `streakFor` has ever said. It only needs asking about the end of each run of
 * done days: one more done day always makes a streak one longer.
 */
export const longestStreak = (log: DayLog, now: number): number =>
  Math.max(0, ...runEnds(log, now).map((day) => streakFor(log, dayTime(day)).current));

/**
 * Every day a freeze covered, in the current streak and in each one before it, as
 * Today showed it then. A freeze in a streak's last days, which did not save it, is
 * not among them.
 */
export function frozenDays(log: DayLog, now: number): Set<string> {
  const frozen = new Set<string>();
  /** The oldest day already in a streak: tomorrow, to begin with. */
  let reached = dayKey(daysBefore(now, -1));
  const take = (from: string, streakDays: number) => {
    const { current, frozenDays: days } = streakFor(log, dayTime(from));
    if (current === 0) return;
    days.forEach((day) => frozen.add(day));
    reached = dayKey(daysBefore(dayTime(from), streakDays + current + days.length - 1));
  };

  const today = dayKey(now);
  // Until today is done, it is a day in the walk back that is not in the streak.
  take(today, (log[today] ?? 0) >= DAILY_QUOTA ? 0 : 1);
  for (const day of runEnds(log, now)) {
    if (day < reached) take(day, 0);
  }
  return frozen;
}

// ---------------------------------------------------------------------------
// Periods
// ---------------------------------------------------------------------------

export const PERIODS = ["30d", "12w", "year", "all"] as const;
export type Period = (typeof PERIODS)[number];

export type Unit = "day" | "week" | "month" | "year";

/** One bar: its first and last day. The last bar ends today. */
export interface Bucket {
  from: string;
  to: string;
}

export interface Buckets {
  unit: Unit;
  buckets: Bucket[];
}

/** Past this many months, All draws years. */
const MAX_MONTHS = 24;

/** The bars of a period, oldest first. `firstDay` is where All starts. */
export function bucketsFor(period: Period, firstDay: string, now: number): Buckets {
  const of = (unit: Unit, count: number, back: (i: number) => string): Buckets => ({
    unit,
    buckets: endingToday(startsOf(count, back), now),
  });
  if (period === "30d") return of("day", 30, (i) => dayKey(daysBefore(now, i)));
  if (period === "12w") {
    const monday = dayTime(weekKey(now));
    return of("week", 12, (i) => dayKey(daysBefore(monday, 7 * i)));
  }

  const today = new Date(now);
  const monthsBack = (i: number) =>
    dayKey(new Date(today.getFullYear(), today.getMonth() - i, 1, 12).getTime());
  const first = new Date(dayTime(firstDay));
  const years = today.getFullYear() - first.getFullYear();
  const months = years * 12 + today.getMonth() - first.getMonth() + 1;

  if (period === "all" && months > MAX_MONTHS) {
    return of("year", years + 1, (i) =>
      dayKey(new Date(today.getFullYear() - i, 0, 1, 12).getTime()),
    );
  }
  return of("month", period === "year" ? 12 : months, monthsBack);
}

/** `count` first days, oldest first. `back(0)` is the newest. */
const startsOf = (count: number, back: (i: number) => string): string[] =>
  Array.from({ length: count }, (_, i) => back(count - 1 - i));

const endingToday = (starts: string[], now: number): Bucket[] =>
  starts.map((from, i) => ({
    from,
    to: i === starts.length - 1 ? dayKey(now) : dayKey(daysBefore(dayTime(starts[i + 1]), 1)),
  }));

/** Cards in each bucket. */
export const countsIn = (log: DayLog, buckets: Bucket[]): number[] =>
  buckets.map(({ from, to }) =>
    sum(Object.entries(log).filter(([day]) => day >= from && day <= to).map(([, n]) => n)),
  );

export interface PeriodTotal {
  cards: number;
  /** Cards a day over the days with any; 0 if there are none. */
  average: number;
}

export function periodTotal(log: DayLog, buckets: Bucket[]): PeriodTotal {
  const from = buckets[0].from;
  const to = buckets[buckets.length - 1].to;
  const counts = Object.entries(log)
    .filter(([day, count]) => day >= from && day <= to && count > 0)
    .map(([, count]) => count);
  const cards = sum(counts);
  return { cards, average: counts.length ? Math.round(cards / counts.length) : 0 };
}

// ---------------------------------------------------------------------------
// Calendar
// ---------------------------------------------------------------------------

export const CALENDAR_WEEKS = 26;

export type Level = "none" | "under" | "hit" | "double" | "frozen";

export interface CalendarDay {
  day: string;
  count: number;
  level: Level;
}

/** The last 26 weeks, each from Monday. The last stops at today. */
export function calendar(log: DayLog, frozen: Set<string>, now: number): CalendarDay[][] {
  const today = dayKey(now);
  const monday = dayTime(weekKey(now));
  const levelOf = (day: string, count: number): Level => {
    if (count >= 2 * DAILY_QUOTA) return "double";
    if (count >= DAILY_QUOTA) return "hit";
    if (frozen.has(day)) return "frozen";
    return count > 0 ? "under" : "none";
  };
  return startsOf(CALENDAR_WEEKS, (i) => dayKey(daysBefore(monday, 7 * i))).map((start) =>
    [0, 1, 2, 3, 4, 5, 6]
      .map((i) => dayKey(daysBefore(dayTime(start), -i)))
      .filter((day) => day <= today)
      .map((day) => {
        const count = log[day] ?? 0;
        return { day, count, level: levelOf(day, count) };
      }),
  );
}

// ---------------------------------------------------------------------------
// Decks in a period
// ---------------------------------------------------------------------------

export interface DeckSeries {
  /** Source id, or null for all the decks that are not active. */
  id: string | null;
  cards: number;
  /** 0..1 of the cards in the period. */
  share: number;
  /** Cards in each bucket. */
  counts: number[];
}

/**
 * The period's cards by deck: the active ones in plan order, then the rest as one.
 * An active deck is kept at 0, so its place, and so its colour, never changes.
 */
export function deckSeries(
  history: DeckHistory,
  active: string[],
  buckets: Bucket[],
): DeckSeries[] {
  const perBucket = buckets.map(({ from, to }) => drilledBetween(history, from, to));
  const seriesOf = (id: string | null, isIn: (deckId: string) => boolean) => {
    const counts = perBucket.map((decks) =>
      sum(decks.filter((d) => isIn(d.id)).map((d) => d.cards)),
    );
    return { id, counts, cards: sum(counts) };
  };
  const series = [
    ...active.map((id) => seriesOf(id, (deckId) => deckId === id)),
    seriesOf(null, (deckId) => !active.includes(deckId)),
  ];
  const total = sum(series.map((s) => s.cards));
  return series.map((s) => ({ ...s, share: total ? s.cards / total : 0 }));
}

// ---------------------------------------------------------------------------
// Days of the week
// ---------------------------------------------------------------------------

export interface Weekdays {
  /** Average cards, Monday first. Null for a day that has not come round yet. */
  averages: (number | null)[];
  /** Indexes into `averages`, or null when there is too little to go on or a tie. */
  extremes: { biggest: number; lightest: number } | null;
}

const MIN_DAYS_TO_COMPARE = 14;

/**
 * Averaged over every such day since the period, or the drilling, began, so a missed
 * Thursday brings Thursdays down. Today joins in once it has cards.
 */
export function weekdays(log: DayLog, from: string, firstDay: string, now: number): Weekdays {
  const start = from > firstDay ? from : firstDay;
  const today = dayKey(now);
  const days = daysFrom(start, today);
  const counts: number[][] = [[], [], [], [], [], [], []];
  for (let i = 0; i < days; i++) {
    const ts = daysBefore(dayTime(start), -i);
    const day = dayKey(ts);
    if (day === today && !log[day]) continue;
    counts[(new Date(ts).getDay() + 6) % 7].push(log[day] ?? 0);
  }
  const averages = counts.map((xs) => (xs.length ? Math.round(sum(xs) / xs.length) : null));

  const known = averages.map((n) => n ?? 0);
  const [most, least] = [Math.max(...known), Math.min(...known)];
  const times = (n: number) => known.filter((x) => x === n).length;
  const clear = days >= MIN_DAYS_TO_COMPARE && times(most) === 1 && times(least) === 1;
  return {
    averages,
    extremes: clear ? { biggest: known.indexOf(most), lightest: known.indexOf(least) } : null,
  };
}

// ---------------------------------------------------------------------------
// Decks as they stand
// ---------------------------------------------------------------------------

export interface DeckData {
  history: DeckHistory;
  plan: DeckPlan;
  /** Labels by source id. */
  records: Record<string, DeckRecords>;
  /** Stored titles, for decks the manifest lacks. */
  titles: DeckTitles;
  /** The active decks' last known mastery, for the same. */
  standings: KnownDeck[];
  sources: { id: string; title: string; drillCards?: number }[];
}

export interface CardStanding {
  easy: number;
  medium: number;
  hard: number;
  unseen: number;
  /** Decks counted. */
  decks: number;
  /** Decks left out because how many cards they have is not known. */
  unknown: number;
}

const inPlan = ({ active, graduated }: DeckPlan) => [...active, ...graduated];

/** The latest grade of every card in the decks that are in the plan or have any. */
export function cardStanding({ plan, records, sources }: DeckData): CardStanding {
  const graded = Object.keys(records).filter((id) => Object.keys(records[id]).length > 0);
  const out = { easy: 0, medium: 0, hard: 0, unseen: 0, decks: 0, unknown: 0 };
  for (const id of new Set([...inPlan(plan), ...graded])) {
    const total = sources.find((s) => s.id === id)?.drillCards;
    if (!total) {
      out.unknown++;
      continue;
    }
    const stats = statsFromRecords(total, records[id] ?? {});
    out.easy += stats.easy;
    out.medium += stats.medium;
    out.hard += stats.hard;
    out.unseen += stats.unseen;
    out.decks++;
  }
  return out;
}

export type DeckStatus = "active" | "graduated" | "paused";

export interface DeckLine {
  id: string;
  title: string;
  status: DeckStatus;
  /** All time. */
  cards: number;
  /** As `masteryPercent` gives it, or null when it is not known. */
  mastered: number | null;
}

/** Every deck in the plan or the history: active first, then the latest drilled. */
export function deckLines(data: DeckData, now: number): DeckLine[] {
  const { history, plan, titles, sources } = data;
  const drilled = drilledBetween(history, "", dayKey(now));
  const statusOf = (id: string): DeckStatus => {
    if (plan.active.includes(id)) return "active";
    return plan.graduated.includes(id) ? "graduated" : "paused";
  };

  return [...new Set([...inPlan(plan), ...drilled.map((d) => d.id)])]
    .map((id) => {
      const deck = drilled.find((d) => d.id === id);
      const status = statusOf(id);
      return {
        last: Object.keys(deck?.days ?? {}).sort().pop() ?? "",
        line: {
          id,
          title: titleOf(id, sources, titles),
          status,
          cards: deck?.cards ?? 0,
          mastered: mastered(id, data),
        },
      };
    })
    .sort((a, b) =>
      Number(b.line.status === "active") - Number(a.line.status === "active") ||
      (a.last === b.last ? 0 : a.last > b.last ? -1 : 1) ||
      b.line.cards - a.line.cards ||
      a.line.title.localeCompare(b.line.title),
    )
    .map(({ line }) => line);
}

export const titleOf = (
  id: string,
  sources: DeckData["sources"],
  titles: DeckTitles,
): string => sources.find((s) => s.id === id)?.title ?? titles[id] ?? id;

function mastered(id: string, { records, sources, standings }: DeckData): number | null {
  const total = sources.find((s) => s.id === id)?.drillCards;
  if (!total) return standings.find((s) => s.id === id)?.pct ?? null;
  const stats = statsFromRecords(total, records[id] ?? {});
  // A retitled question leaves its old label behind, so there can be more than cards.
  return Math.min(100, masteryPercent(stats.mastery));
}

// ---------------------------------------------------------------------------
// Axes
// ---------------------------------------------------------------------------

/** Round values from 0 up to `max` at most, with no more than three above 0. */
export function axisTicks(max: number): number[] {
  if (max < 1) return [0];
  const magnitude = 10 ** Math.floor(Math.log10(max));
  const step = Math.max(
    1,
    [0.2, 0.5, 1, 2, 5].map((n) => n * magnitude).find((s) => max / s < 4) ?? magnitude,
  );
  return Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
}
