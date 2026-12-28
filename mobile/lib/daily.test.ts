import { describe, expect, test } from "bun:test";
import {
  activeStandings,
  addActive,
  buildDailyQueue,
  countsTowardToday,
  DAILY_QUOTA,
  type DailyDeck,
  type DayLog,
  dayKey,
  type DeckPlan,
  EXTRA_BATCH,
  graduate,
  graduationStatus,
  MAX_ACTIVE,
  mergeDayLogs,
  mergePlans,
  mergeResets,
  recordGrade,
  recordsFor,
  recordsSince,
  recountLog,
  removeActive,
  sessionSize,
  streakFor,
  weekView,
  masteryPercent,
  drilledBetween,
  mergeHistories,
  recordDeckGrade,
  recountHistory,
  titlesFor,
  widgetPayload,
  type DeckHistory,
} from "./daily";
import { statsFromRecords, weakestFirst } from "./deckStats";
import type { Card, DeckRecords, Label } from "./drill";

/** June 2026: the 1st, 8th, 15th and 22nd are Mondays. */
const june = (day: number, hour = 12) => new Date(2026, 5, day, hour).getTime();
const juneKey = (day: number) => `2026-06-${String(day).padStart(2, "0")}`;

const doneOn = (...days: number[]): DayLog =>
  Object.fromEntries(days.map((d) => [juneKey(d), DAILY_QUOTA]));

const NOW = june(18);
const YESTERDAY = june(17);

function card(key: string): Card {
  return { key, question: key, answer: "", topic: "", number: "", itemId: 1 };
}

/** A deck of `unseen` ungraded cards followed by the given graded ones. */
function deck(
  sourceId: string,
  unseen: number,
  graded: { label: Label; at: number }[] = [],
): DailyDeck {
  const unseenCards = Array.from({ length: unseen }, (_, i) => card(`new${i}`));
  const gradedCards = graded.map((_, i) => card(`graded${i}`));
  const recs: DeckRecords = Object.fromEntries(
    graded.map((record, i) => [`graded${i}`, record]),
  );
  return { sourceId, cards: [...unseenCards, ...gradedCards], recs };
}

const times = (n: number, label: Label, at: number) =>
  Array.from({ length: n }, () => ({ label, at }));

const rng = () => 0.5;

function queue(input: Partial<Parameters<typeof buildDailyQueue>[0]>) {
  return buildDailyQueue({
    active: [],
    graduated: [],
    size: 100,
    trickle: true,
    now: NOW,
    rng,
    ...input,
  });
}

const countFrom = (cards: { sourceId: string }[], id: string) =>
  cards.filter((c) => c.sourceId === id).length;

const keysOf = (cards: { card: Card }[]) => cards.map((c) => c.card.key).sort();

describe("day log", () => {
  test("the day key changes at local midnight", () => {
    expect(dayKey(new Date(2026, 0, 5, 0).getTime())).toBe("2026-01-05");
    expect(dayKey(new Date(2026, 0, 6, 0).getTime() - 1)).toBe("2026-01-05");
    expect(dayKey(new Date(2026, 0, 6, 0).getTime())).toBe("2026-01-06");
  });

  test("a card counts once per day, and again the next day", () => {
    const first = recordGrade({}, undefined, june(18, 9));
    expect(first).toEqual({ [juneKey(18)]: 1 });

    const prev = { label: "hard" as const, at: june(18, 9) };
    expect(countsTowardToday(prev, june(18, 23))).toBe(false);
    expect(recordGrade(first, prev, june(18, 23))).toEqual(first);

    expect(countsTowardToday(prev, june(19, 0))).toBe(true);
    expect(recordGrade(first, prev, june(19, 0))).toEqual({
      [juneKey(18)]: 1,
      [juneKey(19)]: 1,
    });
  });

  test("recording does not mutate the log it was given", () => {
    const log = { [juneKey(18)]: 4 };
    recordGrade(log, undefined, NOW);
    expect(log).toEqual({ [juneKey(18)]: 4 });
  });

  test("merging keeps the larger count per day and is idempotent", () => {
    const a = { [juneKey(1)]: 10, [juneKey(2)]: 50 };
    const b = { [juneKey(2)]: 30, [juneKey(3)]: 5 };
    const merged = mergeDayLogs(a, b);
    expect(merged).toEqual({ [juneKey(1)]: 10, [juneKey(2)]: 50, [juneKey(3)]: 5 });
    expect(mergeDayLogs(merged, b)).toEqual(merged);
    expect(mergeDayLogs(b, a)).toEqual(merged);
  });

  describe("recount", () => {
    const records = (prefix: string, n: number, at: number): DeckRecords =>
      Object.fromEntries(
        times(n, "easy", at).map((record, i) => [`${prefix}${i}`, record]),
      );

    test("adds up different cards graded on two devices the same day", () => {
      const merged = mergeDayLogs({ [juneKey(18)]: 60 }, { [juneKey(18)]: 60 });
      const decks = [records("a", 60, NOW), records("b", 60, NOW)];
      expect(recountLog(merged, decks)).toEqual({ [juneKey(18)]: 120 });
    });

    test("never lowers a day whose cards were graded again later", () => {
      const log = { [juneKey(17)]: 100, [juneKey(18)]: 5 };
      expect(recountLog(log, [records("a", 5, NOW)])).toEqual(log);
    });

    test("counts by local day, up to midnight", () => {
      const lastMinute = new Date(2026, 5, 17, 23, 59, 59).getTime();
      const midnight = new Date(2026, 5, 18).getTime();
      const deck = { ...records("a", 2, lastMinute), ...records("b", 3, midnight) };
      expect(recountLog({}, [deck])).toEqual({ [juneKey(17)]: 2, [juneKey(18)]: 3 });
    });

    test("ignores records with no usable time", () => {
      const deck = { ...records("a", 1, 0), ...records("b", 1, 1e20) };
      expect(recountLog({}, [deck])).toEqual({});
    });
  });
});

describe("deck resets", () => {
  test("merging keeps the later reset per deck", () => {
    const a = { one: 5, two: 9 };
    const b = { two: 3, three: 1 };
    expect(mergeResets(a, b)).toEqual({ one: 5, two: 9, three: 1 });
    expect(mergeResets(b, a)).toEqual({ one: 5, two: 9, three: 1 });
  });

  test("a reset drops records at or before it and keeps later ones", () => {
    const recs: DeckRecords = {
      before: { label: "easy", at: NOW - 1 },
      same: { label: "easy", at: NOW },
      after: { label: "hard", at: NOW + 1 },
    };
    expect(recordsSince(recs, NOW)).toEqual({ after: recs.after });
    expect(recordsSince(recs, undefined)).toEqual(recs);
  });
});

describe("streak", () => {
  test("an empty log has no streak and no freezes", () => {
    expect(streakFor({}, NOW)).toEqual({
      current: 0,
      todayCount: 0,
      todayDone: false,
      frozenDays: [],
    });
  });

  test("today counts once the quota is met", () => {
    const streak = streakFor(doneOn(16, 17, 18), NOW);
    expect(streak.current).toBe(3);
    expect(streak.todayDone).toBe(true);
  });

  test("an unfinished today does not break the streak or use a freeze", () => {
    const streak = streakFor({ ...doneOn(16, 17), [juneKey(18)]: 99 }, NOW);
    expect(streak).toEqual({
      current: 2,
      todayCount: 99,
      todayDone: false,
      frozenDays: [],
    });
  });

  test("a single miss is frozen and adds nothing", () => {
    const streak = streakFor(doneOn(15, 16, 18), NOW);
    expect(streak.current).toBe(3);
    expect(streak.frozenDays).toEqual([juneKey(17)]);
  });

  test("a second miss in the same week breaks the streak", () => {
    // Wednesday is frozen; Monday, in the same week, cannot be.
    const streak = streakFor(doneOn(13, 14, 16, 18), NOW);
    expect(streak.current).toBe(2);
    expect(streak.frozenDays).toEqual([juneKey(17)]);
  });

  test("one miss in each of two weeks is frozen twice", () => {
    const streak = streakFor(doneOn(10, 11, 13, 14, 15, 16, 18), NOW);
    expect(streak.current).toBe(7);
    expect(streak.frozenDays).toEqual([juneKey(17), juneKey(12)]);
  });

  test("Sunday and Monday are in different weeks, so both can be frozen", () => {
    const streak = streakFor(doneOn(13, 16, 17, 18), NOW);
    expect(streak.current).toBe(4);
    expect(streak.frozenDays).toEqual([juneKey(15), juneKey(14)]);
  });

  test("a freeze never extends past the oldest done day", () => {
    expect(streakFor(doneOn(18), NOW)).toMatchObject({ current: 1, frozenDays: [] });
  });

  test("two missed days since the last done day end the streak, unfrozen", () => {
    expect(streakFor(doneOn(15), NOW)).toMatchObject({ current: 0, frozenDays: [] });
  });

  test("the week view agrees with the streak", () => {
    const log = { ...doneOn(13, 14, 15, 17), [juneKey(18)]: 40 };
    expect(weekView(log, NOW).map((d) => [d.day, d.count, d.status])).toEqual([
      [juneKey(12), 0, "missed"],
      [juneKey(13), 100, "done"],
      [juneKey(14), 100, "done"],
      [juneKey(15), 100, "done"],
      [juneKey(16), 0, "frozen"],
      [juneKey(17), 100, "done"],
      [juneKey(18), 40, "today"],
    ]);
    expect(weekView(doneOn(18), NOW).at(-1)?.status).toBe("done");
  });
});

describe("deck history", () => {
  const [mon, tue, wed] = [15, 16, 17].map(juneKey);
  const history: DeckHistory = { [mon]: { a: 10, b: 5 }, [tue]: { a: 3 } };
  const rec = (at: number) => ({ label: "easy" as const, at });

  test("counts a card for its deck exactly when the day log counts it", () => {
    let log: DayLog = {};
    let kept: DeckHistory = {};
    const recs: Record<string, DeckRecords> = { a: { old: rec(YESTERDAY) }, b: {} };
    // Two decks may share a card key; a repeat on one day counts once.
    for (const [id, key] of [["a", "old"], ["a", "x"], ["b", "x"], ["a", "x"], ["b", "y"]]) {
      log = recordGrade(log, recs[id][key], NOW);
      kept = recordDeckGrade(kept, id, recs[id][key], NOW);
      recs[id][key] = rec(NOW);
    }
    expect(kept).toEqual({ [juneKey(18)]: { a: 2, b: 2 } });
    expect(log).toEqual({ [juneKey(18)]: 4 });
  });

  test("merging keeps the larger count, in either order and however often", () => {
    const other: DeckHistory = { [mon]: { a: 4, b: 9, c: 1 }, [wed]: { c: 2 } };
    const both = { [mon]: { a: 10, b: 9, c: 1 }, [tue]: { a: 3 }, [wed]: { c: 2 } };
    expect(mergeHistories(history, other)).toEqual(both);
    expect(mergeHistories(other, history)).toEqual(both);
    expect(mergeHistories(both, other)).toEqual(both);
  });

  test("recounting fills in days from the labels and lowers nothing", () => {
    const labels = {
      a: { p: rec(june(15)), q: rec(june(17)), r: rec(june(17)) },
      c: { p: rec(june(15)), undated: rec(0) },
    };
    const filled = { [mon]: { a: 10, b: 5, c: 1 }, [tue]: { a: 3 }, [wed]: { a: 2 } };
    expect(recountHistory(history, labels)).toEqual(filled);
    expect(recountHistory(filled, labels)).toEqual(filled);
  });

  test("reads the decks drilled between two days, most cards first", () => {
    const kept = { ...history, [wed]: { b: 20 } };
    expect(drilledBetween(kept, mon, tue)).toEqual([
      { id: "a", cards: 13, days: { [mon]: 10, [tue]: 3 } },
      { id: "b", cards: 5, days: { [mon]: 5 } },
    ]);
    expect(drilledBetween(kept, mon, wed).map((d) => [d.id, d.cards])).toEqual([["b", 25], ["a", 13]]);
    expect(drilledBetween(kept, juneKey(18), juneKey(30))).toEqual([]);
  });
});

describe("widgetPayload", () => {
  const streaks = (log: DayLog, now: number) => widgetPayload(log, now).streaks;

  test("describes today", () => {
    expect(widgetPayload({ ...doneOn(16, 17), [juneKey(18)]: 40 }, NOW)).toEqual({
      v: 1,
      day: juneKey(18),
      count: 40,
      quota: DAILY_QUOTA,
      streaks: [2, 2, 0, 0],
      weeks: ["mmmmddt", "mmmddft", "mmddmmt", "mddmmmt"],
      decks: [],
    });
    expect(widgetPayload({}, NOW)).toMatchObject({ count: 0, streaks: [0, 0, 0, 0] });
  });

  test("a later miss that takes the week's freeze exposes an earlier one", () => {
    // Monday and Wednesday done, seen on Thursday.
    expect(streaks(doneOn(15, 17), june(18))).toEqual([2, 1, 0, 0]);
  });

  test("the weeks show the freeze moving with the streak", () => {
    // Monday and Wednesday done: Tuesday is frozen until Thursday takes the freeze.
    expect(widgetPayload(doneOn(15, 17), june(18)).weeks).toEqual([
      "mmmdfdt",
      "mmdmdft",
      "mdmdmmt",
      "dmdmmmt",
    ]);
  });

  test("a week ends on a done day once the quota is met", () => {
    expect(widgetPayload(doneOn(17, 18), june(18)).weeks?.[0]).toBe("mmmmmdd");
  });

  test("a new week brings a new freeze", () => {
    // Saturday done, seen on Sunday: Sunday and Monday are in different weeks.
    expect(streaks(doneOn(20), june(21))).toEqual([1, 1, 1, 0]);
  });

  test("counts today once it is done, whatever the time", () => {
    for (const hour of [0, 12, 23]) {
      expect(streaks(doneOn(17, 18), june(18, hour))).toEqual([2, 2, 2, 0]);
    }
  });

  test("the streak is always 0 on the day after the table", () => {
    for (let day = 15; day <= 21; day++) {
      const log = doneOn(...Array.from({ length: day }, (_, i) => i + 1));
      expect(streakFor(log, june(day + 4)).current).toBe(0);
    }
  });

  test("carries deck titles and percentages, and nothing else about a deck", () => {
    const decks = [{ id: "a", title: "A", pct: 71 }];
    expect(widgetPayload({}, NOW, DAILY_QUOTA, decks).decks).toEqual([{ title: "A", pct: 71 }]);
  });

  test("uses the quota it is given", () => {
    expect(widgetPayload({ [juneKey(18)]: 5 }, NOW, 5)).toMatchObject({
      quota: 5,
      streaks: [1, 1, 1, 0],
    });
  });
});

describe("activeStandings", () => {
  const plan = (...active: string[]): DeckPlan => ({ active, graduated: ["g"], at: 1 });
  const at = (id: string, pct: number) => ({ id, title: id.toUpperCase(), pct });

  test("follows the plan's order, and prefers what was just worked out", () => {
    const fresh = [at("a", 10), at("b", 20)];
    const known = [at("b", 5), at("c", 30)];
    expect(activeStandings(plan("c", "b", "a"), fresh, known))
      .toEqual([at("c", 30), at("b", 20), at("a", 10)]);
  });

  test("leaves out unknown decks and ones no longer active", () => {
    expect(activeStandings(plan("a", "new"), [], [at("a", 10), at("g", 90)])).toEqual([at("a", 10)]);
    expect(activeStandings(plan(), [at("a", 10)], [])).toEqual([]);
  });

  test("stops at the limit whatever a synced plan holds", () => {
    const ids = ["a", "b", "c", "d", "e"];
    expect(activeStandings(plan(...ids), ids.map((id) => at(id, 1)), [])).toHaveLength(MAX_ACTIVE);
  });
});

test("mastery percent rounds down, but not past a whole number", () => {
  expect(masteryPercent(0.799)).toBe(79);
  expect(masteryPercent(0.29)).toBe(29);
  expect([masteryPercent(0), masteryPercent(1)]).toEqual([0, 100]);
});

describe("deck plan", () => {
  const plan: DeckPlan = { active: ["a", "b"], graduated: ["g"], at: 1 };

  test("adding stops at the limit without restamping", () => {
    const full: DeckPlan = { active: ["a", "b", "c", "d"], graduated: [], at: 1 };
    expect(full.active).toHaveLength(MAX_ACTIVE);
    expect(addActive(full, "e", 2)).toEqual(full);
  });

  test("adding an active deck changes nothing", () => {
    expect(addActive(plan, "a", 2)).toEqual(plan);
  });

  test("adding a graduated deck takes it back out of graduated", () => {
    expect(addActive(plan, "g", 2)).toEqual({
      active: ["a", "b", "g"],
      graduated: [],
      at: 2,
    });
  });

  test("removing and graduating only affect active decks", () => {
    expect(removeActive(plan, "a", 2)).toEqual({ active: ["b"], graduated: ["g"], at: 2 });
    expect(graduate(plan, "a", 2)).toEqual({ active: ["b"], graduated: ["g", "a"], at: 2 });
    expect(removeActive(plan, "x", 2)).toEqual(plan);
    expect(graduate(plan, "x", 2)).toEqual(plan);
  });

  test("titles come from the manifest, then storage, for the given decks only", () => {
    const sources = [
      { id: "a", title: "New A" },
      { id: "unplanned", title: "Unplanned" },
    ];
    const stored = { a: "Old A", g: "Stored G", removed: "Removed" };
    expect(titlesFor(["a", "b", "g"], sources, stored)).toEqual({ a: "New A", g: "Stored G" });
  });

  test("the newer plan wins whole", () => {
    const newer: DeckPlan = { active: ["z"], graduated: [], at: 5 };
    expect(mergePlans(plan, newer)).toEqual(newer);
    expect(mergePlans(newer, plan)).toEqual(newer);
  });
});

describe("graduation", () => {
  const passing = { allSeen: true, noHard: true, mastery: true, fresh: true };
  const statusOf = (total: number, graded: { label: Label; at: number }[]) =>
    graduationStatus(total, deck("a", 0, graded).recs, NOW);

  test("a known deck graduates, at exactly the mastery threshold", () => {
    const status = statusOf(10, [
      ...times(6, "easy", YESTERDAY),
      ...times(4, "medium", YESTERDAY),
    ]);
    expect(status).toEqual({ graduated: true, rules: passing, mastery: 0.8 });
  });

  test("an unseen card alone blocks it", () => {
    const status = statusOf(10, times(9, "easy", YESTERDAY));
    expect(status.graduated).toBe(false);
    expect(status.rules).toEqual({ ...passing, allSeen: false });
  });

  test("a hard card alone blocks it", () => {
    const status = statusOf(10, [
      ...times(9, "easy", YESTERDAY),
      ...times(1, "hard", YESTERDAY),
    ]);
    expect(status.graduated).toBe(false);
    expect(status.rules).toEqual({ ...passing, noHard: false });
  });

  test("low mastery alone blocks it", () => {
    const status = statusOf(10, times(10, "medium", YESTERDAY));
    expect(status.graduated).toBe(false);
    expect(status.rules).toEqual({ ...passing, mastery: false });
  });

  test("one stale record alone blocks it", () => {
    const stale = new Date(2026, 4, 1, 12).getTime();
    const status = statusOf(10, [
      ...times(9, "easy", YESTERDAY),
      ...times(1, "easy", stale),
    ]);
    expect(status.graduated).toBe(false);
    expect(status.rules).toEqual({ ...passing, fresh: false });
  });

  test("the record of a card that no longer exists cannot block it", () => {
    const { cards, recs } = deck("a", 0, times(10, "easy", YESTERDAY));
    const withOrphan = { ...recs, retitled: { label: "hard" as const, at: 0 } };
    expect(recordsFor(cards, withOrphan)).toEqual(recs);
    expect(graduationStatus(10, withOrphan, NOW).graduated).toBe(false);
    expect(graduationStatus(10, recordsFor(cards, withOrphan), NOW).graduated).toBe(true);
  });

  test("an empty deck never graduates", () => {
    expect(statusOf(0, [])).toMatchObject({ graduated: false, mastery: 0 });
  });
});

describe("deck ranking", () => {
  const statsOf = (total: number, graded: { label: Label; at: number }[]) =>
    statsFromRecords(total, deck("a", 0, graded).recs);

  test("stats count labels against the manifest total", () => {
    const graded = [...times(1, "hard", NOW), ...times(2, "medium", NOW), ...times(3, "easy", NOW)];
    expect(statsOf(10, graded)).toEqual({
      total: 10, hard: 1, medium: 2, easy: 3, unseen: 4, mastery: 0.4,
    });
    expect(statsOf(0, [])).toMatchObject({ unseen: 0, mastery: 0 });
  });

  test("weakest attempted deck first, unattempted last in the given order", () => {
    const decks = ["new1", "known", "weak", "new2", "weakest"].map((id) => ({ id }));
    const stats = {
      new1: statsOf(10, []),
      known: statsOf(10, times(10, "easy", NOW)),
      weak: statsOf(10, times(4, "medium", NOW)),
      weakest: statsOf(10, times(3, "hard", NOW)),
    };
    expect(weakestFirst(decks, stats).map((d) => d.id)).toEqual([
      "weakest", "weak", "known", "new1", "new2",
    ]);
  });
});

describe("session size", () => {
  test("is what the quota still needs, then a fixed extra batch", () => {
    expect(sessionSize(0)).toBe(DAILY_QUOTA);
    expect(sessionSize(DAILY_QUOTA - 1)).toBe(1);
    expect(sessionSize(DAILY_QUOTA)).toBe(EXTRA_BATCH);
    expect(sessionSize(DAILY_QUOTA + 7)).toBe(EXTRA_BATCH);
  });
});

describe("daily queue", () => {
  test("fills the size, split evenly across active decks", () => {
    const cards = queue({ active: [deck("a", 200), deck("b", 200)] });
    expect(cards).toHaveLength(100);
    expect(countFrom(cards, "a")).toBe(50);
    expect(countFrom(cards, "b")).toBe(50);
  });

  test("nothing owed gives an empty queue", () => {
    const active = [deck("a", 20)];
    const graduated = [deck("g", 0, times(20, "easy", YESTERDAY))];
    expect(queue({ active, graduated, size: 0 })).toEqual([]);
    expect(queue({ active, graduated, size: -20 })).toEqual([]);
  });

  test("never repeats a card graded today", () => {
    const graded = [
      { label: "hard" as const, at: june(18, 0) },
      { label: "easy" as const, at: YESTERDAY },
    ];
    const cards = queue({
      active: [deck("a", 0, graded)],
      graduated: [deck("g", 0, graded)],
    });
    expect(keysOf(cards)).toEqual(["graded1", "graded1"]);
  });

  test("a tenth goes to review, oldest first across graduated decks", () => {
    const graduated = [
      deck("g1", 0, [...times(6, "easy", june(1)), ...times(20, "easy", june(10))]),
      deck("g2", 0, [...times(4, "easy", june(2)), ...times(20, "easy", june(11))]),
    ];
    const cards = queue({ active: [deck("a", 200)], graduated });
    expect(cards).toHaveLength(100);
    expect(countFrom(cards, "g1")).toBe(6);
    expect(countFrom(cards, "g2")).toBe(4);
  });

  test("no review when the trickle is off", () => {
    const graduated = [deck("g", 0, times(20, "easy", YESTERDAY))];
    const cards = queue({ active: [deck("a", 200)], graduated, trickle: false });
    expect(countFrom(cards, "g")).toBe(0);
    expect(countFrom(cards, "a")).toBe(100);
  });

  test("review slots that cannot be filled go to active decks", () => {
    const graduated = [deck("g", 0, times(3, "easy", YESTERDAY))];
    const cards = queue({ active: [deck("a", 200)], graduated });
    expect(countFrom(cards, "g")).toBe(3);
    expect(countFrom(cards, "a")).toBe(97);
  });

  test("reviews take the slots active decks cannot fill, oldest first", () => {
    const today = times(5, "easy", june(18, 1));
    const graduated = [
      deck("g1", 0, [...times(30, "easy", june(1)), ...today]),
      deck("g2", 0, [...times(30, "easy", june(2)), ...times(60, "easy", june(10))]),
    ];
    const cards = queue({ active: [deck("a", 30)], graduated });
    expect(cards).toHaveLength(100);
    expect(countFrom(cards, "a")).toBe(30);
    // All of 1 and 2 June, then 10 from 10 June; none graded today.
    expect(countFrom(cards, "g1")).toBe(30);
    expect(countFrom(cards, "g2")).toBe(40);
    const ids = cards.map((c) => `${c.sourceId}/${c.card.key}`);
    expect(new Set(ids).size).toBe(100);
  });

  test("reviews do not fill the gap when the trickle is off", () => {
    const graduated = [deck("g", 0, times(90, "easy", YESTERDAY))];
    const cards = queue({ active: [deck("a", 30)], graduated, trickle: false });
    expect(cards).toHaveLength(30);
    expect(countFrom(cards, "g")).toBe(0);
  });

  test("a short deck gives its slack to the others", () => {
    const cards = queue({ active: [deck("a", 10), deck("b", 200), deck("c", 200)] });
    expect(countFrom(cards, "a")).toBe(10);
    expect(countFrom(cards, "b")).toBe(45);
    expect(countFrom(cards, "c")).toBe(45);
  });

  test("returns what there is when every deck is short", () => {
    expect(queue({ active: [deck("a", 10), deck("b", 5)] })).toHaveLength(15);
  });

  test("a deck splits half unseen in document order, half re-grades", () => {
    const active = [deck("a", 50, times(50, "hard", YESTERDAY))];
    expect(keysOf(queue({ active, size: 4 }))).toEqual([
      "graded0",
      "graded1",
      "new0",
      "new1",
    ]);
  });

  test("slack flows both ways between unseen and re-grades", () => {
    const fewUnseen = queue({
      active: [deck("a", 1, times(50, "hard", YESTERDAY))],
      size: 10,
    });
    expect(keysOf(fewUnseen).filter((k) => k.startsWith("new"))).toHaveLength(1);
    expect(fewUnseen).toHaveLength(10);

    const fewRegrades = queue({
      active: [deck("a", 50, times(2, "hard", YESTERDAY))],
      size: 10,
    });
    expect(keysOf(fewRegrades).filter((k) => k.startsWith("new"))).toHaveLength(8);
    expect(fewRegrades).toHaveLength(10);
  });

  test("re-grades go hard, medium, easy, then oldest first", () => {
    const active = [
      deck("a", 0, [
        { label: "easy", at: june(1) },
        { label: "medium", at: june(9) },
        { label: "medium", at: june(3) },
        { label: "hard", at: june(10) },
        { label: "hard", at: june(5) },
      ]),
    ];
    expect(keysOf(queue({ active, size: 1 }))).toEqual(["graded4"]);
    expect(keysOf(queue({ active, size: 3 }))).toEqual(["graded2", "graded3", "graded4"]);
    expect(keysOf(queue({ active, size: 4 }))).not.toContain("graded0");
  });

  test("the rng decides the order", () => {
    const active = [deck("a", 3)];
    const order = (r: () => number) =>
      queue({ active, rng: r }).map((c) => c.card.key);
    expect(order(() => 0.999)).toEqual(["new0", "new1", "new2"]);
    expect(order(() => 0)).toEqual(["new1", "new2", "new0"]);
  });
});
