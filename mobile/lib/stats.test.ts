import { describe, expect, test } from "bun:test";
import { dayKey, daysBefore, streakFor, type DayLog } from "./daily";
import type { DeckRecords, Label } from "./drill";
import {
  axisTicks, bucketsFor, calendar, cardStanding, countsIn, dayTime, deckLines, deckSeries,
  firstDrilled, frozenDays, longestStreak, overview, periodTotal, weekdays, type DeckData,
} from "./stats";

/** A Thursday. */
const NOW = new Date(2026, 5, 18, 15).getTime();
const TODAY = "2026-06-18";

const back = (days: number) => dayKey(daysBefore(NOW, days));

/** A log from the counts of consecutive days, the last of them today. */
const logOf = (...counts: number[]): DayLog =>
  Object.fromEntries(counts.map((n, i) => [back(counts.length - 1 - i), n]));

const labelled = (counts: Partial<Record<Label, number>>): DeckRecords =>
  Object.fromEntries(
    Object.entries(counts).flatMap(([label, n]) =>
      Array.from({ length: n }, (_, i) => [`${label}${i}`, { label: label as Label, at: NOW }]),
    ),
  );

describe("overview", () => {
  test("is null until a card is drilled", () => {
    expect(overview({}, NOW)).toBeNull();
    expect(overview({ [TODAY]: 0 }, NOW)).toBeNull();
  });

  test("averages over the days drilled, not the days missed", () => {
    expect(overview(logOf(100, 0, 150, 51), NOW)).toEqual({
      total: 301,
      streak: 2,
      longest: 2,
      daysHit: 2,
      daysDrilled: 3,
      average: 100,
      best: { day: back(1), count: 150 },
    });
  });

  test("leaves out a day still to come", () => {
    const log = { ...logOf(40), "2026-06-19": 500 };
    expect(overview(log, NOW)).toMatchObject({ total: 40, best: { day: TODAY } });
    expect(firstDrilled({ "2026-06-19": 500 }, NOW)).toBeNull();
  });
});

describe("streaks", () => {
  test("the longest uses the weekly freeze, as the current one does", () => {
    // Mon 1 to Sun 14 June, with one miss in each week, then nothing.
    const log: DayLog = {};
    for (let d = 1; d <= 14; d++) log[`2026-06-${String(d).padStart(2, "0")}`] = 100;
    delete log["2026-06-03"];
    delete log["2026-06-10"];
    expect(longestStreak(log, NOW)).toBe(12);
    expect(streakFor(log, NOW).current).toBe(0);
    expect([...frozenDays(log, NOW)].sort()).toEqual(["2026-06-03", "2026-06-10"]);

    delete log["2026-06-04"];
    expect(longestStreak(log, NOW)).toBe(9);
  });

  test("agree with asking streakFor about every day", () => {
    let seed = 7;
    const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let round = 0; round < 40; round++) {
      const log = logOf(...Array.from({ length: 60 }, () => (rng() < 0.75 ? 100 : 30)));
      const each = Array.from({ length: 60 }, (_, i) => streakFor(log, daysBefore(NOW, i)).current);
      expect(longestStreak(log, NOW)).toBe(Math.max(...each));
    }
  });

  test("marks the freezes of the current streak while today is still owed", () => {
    // Thu today, Wed missed, Tue and Mon done.
    expect([...frozenDays(logOf(100, 100, 20, 5), NOW)]).toEqual([back(1)]);
  });

  test("does not mark a miss that ended a streak", () => {
    expect([...frozenDays(logOf(100, 0, 0, 100), NOW)]).toEqual([]);
  });
});

describe("periods", () => {
  test("30 days is a bar a day, ending today", () => {
    const { unit, buckets } = bucketsFor("30d", TODAY, NOW);
    expect(unit).toBe("day");
    expect(buckets).toHaveLength(30);
    expect(buckets[0]).toEqual({ from: "2026-05-20", to: "2026-05-20" });
    expect(buckets[29]).toEqual({ from: TODAY, to: TODAY });
  });

  test("12 weeks starts each bar on a Monday", () => {
    const { unit, buckets } = bucketsFor("12w", TODAY, NOW);
    expect(unit).toBe("week");
    expect(buckets).toHaveLength(12);
    expect(buckets[10]).toEqual({ from: "2026-06-08", to: "2026-06-14" });
    expect(buckets[11]).toEqual({ from: "2026-06-15", to: TODAY });
    expect(buckets.every((b) => new Date(dayTime(b.from)).getDay() === 1)).toBe(true);
  });

  test("a year is 12 months, across a new year", () => {
    const { unit, buckets } = bucketsFor("year", TODAY, NOW);
    expect(unit).toBe("month");
    expect(buckets).toHaveLength(12);
    expect(buckets[0]).toEqual({ from: "2025-07-01", to: "2025-07-31" });
    expect(buckets[11]).toEqual({ from: "2026-06-01", to: TODAY });
  });

  test("all is months from the first day, and years past 24 months", () => {
    expect(bucketsFor("all", TODAY, NOW)).toEqual({
      unit: "month", buckets: [{ from: "2026-06-01", to: TODAY }],
    });
    const months = bucketsFor("all", "2024-07-31", NOW);
    expect([months.unit, months.buckets.length, months.buckets[0].from])
      .toEqual(["month", 24, "2024-07-01"]);
    expect(bucketsFor("all", "2024-06-30", NOW)).toEqual({
      unit: "year",
      buckets: [
        { from: "2024-01-01", to: "2024-12-31" },
        { from: "2025-01-01", to: "2025-12-31" },
        { from: "2026-01-01", to: TODAY },
      ],
    });
  });

  test("counts and totals cover the bars and nothing else", () => {
    const log = { "2026-05-19": 999, "2026-05-20": 10, [TODAY]: 31 };
    const { buckets } = bucketsFor("30d", TODAY, NOW);
    const counts = countsIn(log, buckets);
    expect([counts[0], counts[1], counts[29]]).toEqual([10, 0, 31]);
    expect(periodTotal(log, buckets)).toEqual({ cards: 41, average: 21 });
    expect(periodTotal({}, buckets)).toEqual({ cards: 0, average: 0 });
  });
});

test("the calendar has 26 weeks from Monday, stops today and ranks each day", () => {
  const log = logOf(100, 100, 99, 0, 200, 199);
  const weeks = calendar(log, new Set([back(2)]), NOW);
  expect(weeks).toHaveLength(26);
  expect(weeks.slice(0, -1).every((w) => w.length === 7)).toBe(true);
  // Monday to Thursday, with the freeze on Tuesday.
  expect(weeks[25].map((d) => d.level)).toEqual(["under", "frozen", "double", "hit"]);
  expect(weeks[25][3]).toEqual({ day: TODAY, count: 199, level: "hit" });
  expect(weeks[0][0].level).toBe("none");
});

test("decks in a period keep plan order, with the rest as one", () => {
  const history = {
    [back(40)]: { rivers: 500 },
    [back(1)]: { rivers: 10, moons: 60, birds: 20 },
    [TODAY]: { moons: 5, chess: 5 },
  };
  const { buckets } = bucketsFor("30d", TODAY, NOW);
  const series = deckSeries(history, ["rivers", "moons", "trees"], buckets);
  expect(series.map((s) => [s.id, s.cards, s.share])).toEqual([
    ["rivers", 10, 0.1], ["moons", 65, 0.65], ["trees", 0, 0], [null, 25, 0.25],
  ]);
  expect(series[1].counts.slice(-2)).toEqual([60, 5]);
  expect(deckSeries({}, [], buckets)).toMatchObject([{ id: null, cards: 0, share: 0 }]);
});

describe("days of the week", () => {
  const monday = "2026-06-01";

  test("a missed day counts as none, and today only once started", () => {
    const log = { "2026-06-01": 100, "2026-06-04": 90, "2026-06-08": 50 };
    const { averages } = weekdays(log, monday, monday, NOW);
    // Three Mondays (one missed) and two finished Thursdays.
    expect([averages[0], averages[3]]).toEqual([50, 45]);
    expect(weekdays({ ...log, [TODAY]: 30 }, monday, monday, NOW).averages[3]).toBe(40);
  });

  test("does not count from before the first day", () => {
    const { averages } = weekdays({ [back(1)]: 80, [TODAY]: 20 }, "2026-01-01", back(1), NOW);
    expect(averages).toEqual([null, null, 80, 20, null, null, null]);
  });

  test("names the extremes only with two weeks and no tie", () => {
    const log: DayLog = {};
    for (let i = 0; i < 21; i++) {
      log[back(i)] = 100 + new Date(daysBefore(NOW, i)).getDay();
    }
    // Saturday is the most, Sunday the fewest.
    expect(weekdays(log, back(20), back(20), NOW).extremes).toEqual({ biggest: 5, lightest: 6 });
    expect(weekdays(log, back(12), back(20), NOW).extremes).toBeNull();
    expect(weekdays(logOf(...Array(21).fill(100)), back(20), back(20), NOW).extremes).toBeNull();
  });
});

describe("decks as they stand", () => {
  const data: DeckData = {
    history: {
      [back(9)]: { chess: 40, rivers: 7 },
      [back(2)]: { birds: 30, moons: 1 },
      [TODAY]: { moons: 20 },
    },
    plan: { active: ["rivers", "moons"], graduated: ["trees"], at: 1 },
    records: {
      rivers: labelled({ easy: 2, medium: 2, hard: 1 }),
      moons: labelled({ easy: 3 }),
      chess: labelled({ hard: 4 }),
      birds: {},
    },
    titles: { moons: "Moons", chess: "Chess" },
    standings: [{ id: "moons", title: "Moons", pct: 12 }],
    sources: [
      { id: "rivers", title: "Rivers", drillCards: 10 },
      { id: "trees", title: "Trees", drillCards: 5 },
      { id: "birds", title: "Birds", drillCards: 8 },
      { id: "poems", title: "Poems", drillCards: 50 },
    ],
  };

  test("cards are only counted for decks whose size is known", () => {
    expect(cardStanding(data)).toEqual({
      easy: 2, medium: 2, hard: 1, unseen: 10, decks: 2, unknown: 2,
    });
  });

  test("lists active decks, then the latest drilled, without guessing mastery", () => {
    expect(deckLines(data, NOW)).toEqual([
      { id: "moons", title: "Moons", status: "active", cards: 21, mastered: 12 },
      { id: "rivers", title: "Rivers", status: "active", cards: 7, mastered: 30 },
      { id: "birds", title: "Birds", status: "paused", cards: 30, mastered: 0 },
      { id: "chess", title: "Chess", status: "paused", cards: 40, mastered: null },
      { id: "trees", title: "Trees", status: "graduated", cards: 0, mastered: 0 },
    ]);
  });

  test("falls back to the id, and never passes 100%", () => {
    const [line] = deckLines(
      {
        ...data,
        plan: { active: ["old"], graduated: [], at: 1 },
        history: {},
        records: { old: labelled({ easy: 9 }) },
        sources: [],
      },
      NOW,
    );
    expect(line).toMatchObject({ title: "old", mastered: null });
    const sources = [{ id: "old", title: "Old", drillCards: 6 }];
    const records = { old: labelled({ easy: 9 }) };
    const plan = { active: ["old"], graduated: [], at: 1 };
    expect(deckLines({ ...data, plan, history: {}, records, sources }, NOW)[0].mastered).toBe(100);
  });
});

test("axis ticks are round and few", () => {
  expect(axisTicks(0)).toEqual([0]);
  expect(axisTicks(3)).toEqual([0, 1, 2, 3]);
  expect(axisTicks(130)).toEqual([0, 50, 100]);
  expect(axisTicks(255)).toEqual([0, 100, 200]);
  expect(axisTicks(1200)).toEqual([0, 500, 1000]);
  expect(axisTicks(31000)).toEqual([0, 10000, 20000, 30000]);
});
