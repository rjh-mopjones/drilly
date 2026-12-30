import { beforeEach, expect, jest, mock, spyOn, test } from "bun:test";

const storage = new Map<string, string>();
mock.module("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: async (k: string) => storage.get(k) ?? null,
    setItem: async (k: string, v: string) => { storage.set(k, v); },
    removeItem: async (k: string) => { storage.delete(k); },
    getAllKeys: async () => [...storage.keys()],
  },
}));

const { holdAutoSync, startAutoSync, syncIfUnsynced } = await import("./autoSync");
const { dayKey } = await import("./daily");
const {
  loadDayLog, loadDrilledBetween, loadHistory, loadPlan, loadResets, loadWidgetOptions,
  noteDecks, rememberTitles, resetDeck, saveGrade, startWidget, updatePlan, updateWidgetOptions,
} = await import("./dailyStore");
const { loadDeck } = await import("./drill");
const { connect, syncAll } = await import("./drillSync");
const { getUnsynced, getWord, markUnsynced, setWord } = await import("./syncState");

const WORD = "example-word";
const NOW = new Date(2026, 5, 18, 12).getTime();
const TODAY = dayKey(NOW);
const easy = (at: number) => ({ label: "easy" as const, at });

type Body = {
  data: Record<string, { label: string; at: number }>;
  daily: {
    log: Record<string, number>;
    plan: { active: string[]; graduated: string[]; at: number };
    resets?: Record<string, number>;
  };
  history?: Record<string, Record<string, number>>;
};

/** Lets a sync that has started finish. Everything here resolves in microtasks. */
const settled = async () => {
  for (let i = 0; i < 500; i++) await Promise.resolve();
};

/** What the server holds, and the requests it was sent, in order. */
let remote: Partial<Body> | null;
let requests: string[];
/** Runs while a request is in flight, before the server acts on it. */
let during: (method: string) => unknown;

globalThis.fetch = (async (_url: string, init?: RequestInit) => {
  const method = init?.method ?? "GET";
  requests.push(method);
  await during(method);
  if (method === "GET") return Response.json({ exists: !!remote, ...remote });
  const { data, daily, history } = JSON.parse(String(init?.body)) as Body;
  remote = { data, daily, history };
  return Response.json({ ok: true });
}) as typeof fetch;

beforeEach(async () => {
  storage.clear();
  remote = null;
  requests = [];
  during = () => {};
  await setWord(WORD);
});

test("without a word, nothing is sent and nothing is flagged", async () => {
  await setWord("");
  await saveGrade("deck", "a", "easy", NOW);
  expect(await syncAll()).toBeNull();
  await syncIfUnsynced();
  expect(requests).toEqual([]);
  expect(await getUnsynced()).toBeNull();
});

test("first sync of a word that has cards but no daily blob", async () => {
  remote = { data: { "deck::b": easy(NOW) } };
  await updatePlan(() => ({ active: ["deck"], graduated: [], at: NOW }));
  await saveGrade("deck", "a", "easy", NOW);

  expect(await syncAll()).toEqual({ cards: 2 });

  const plan = { active: ["deck"], graduated: [], at: NOW };
  expect(remote).toEqual({
    data: { "deck::a": easy(NOW), "deck::b": easy(NOW) },
    daily: { log: { [TODAY]: 2 }, plan, resets: {} },
    history: { [TODAY]: { deck: 2 } },
  });
  expect(await loadDeck("deck")).toEqual({ a: easy(NOW), b: easy(NOW) });
  expect(await loadDayLog()).toEqual({ [TODAY]: 2 });
  expect(await loadPlan()).toEqual(plan);
  expect(await getUnsynced()).toBeNull();
});

test("the newer plan and the larger counts win on both sides", async () => {
  const theirs = { active: ["other"], graduated: ["deck"], at: NOW };
  remote = { data: {}, daily: { log: { "2026-06-01": 100 }, plan: theirs } };
  await updatePlan(() => ({ active: ["deck"], graduated: [], at: NOW - 1 }));
  await syncAll();
  expect(await loadPlan()).toEqual(theirs);
  expect(await loadDayLog()).toEqual({ "2026-06-01": 100 });
  expect(remote.daily).toEqual({ log: { "2026-06-01": 100 }, plan: theirs, resets: {} });
});

test("a reset empties the deck on both sides and keeps the day's count", async () => {
  await saveGrade("deck", "a", "easy", NOW);
  await saveGrade("other", "c", "easy", NOW);
  await syncAll();
  // As left by a version of the app that did not store resets.
  delete remote!.daily!.resets;

  await resetDeck("deck", NOW + 1);
  expect(await getUnsynced()).not.toBeNull();
  await syncAll();

  expect(await loadDeck("deck")).toEqual({});
  expect(remote?.data).toEqual({ "other::c": easy(NOW) });
  expect(remote?.daily?.resets).toEqual({ deck: NOW + 1 });
  expect(await loadDayLog()).toEqual({ [TODAY]: 2 });
});

test("another device's reset drops only the cards graded before it", async () => {
  const resets = { deck: NOW };
  remote = { data: {}, daily: { log: {}, plan: { active: [], graduated: [], at: 0 }, resets } };
  await saveGrade("deck", "before", "easy", NOW - 1);
  await saveGrade("deck", "after", "easy", NOW + 1);
  await syncAll();
  expect(await loadDeck("deck")).toEqual({ after: easy(NOW + 1) });
  expect(remote?.data).toEqual({ "deck::after": easy(NOW + 1) });
  expect(await loadResets()).toEqual(resets);
});

test("a card graded elsewhere after this device's reset survives it", async () => {
  remote = { data: { "deck::before": easy(NOW - 1), "deck::after": easy(NOW + 1) } };
  await resetDeck("deck", NOW);
  await syncAll();
  expect(await loadDeck("deck")).toEqual({ after: easy(NOW + 1) });
  expect(remote?.data).toEqual({ "deck::after": easy(NOW + 1) });
});

test("a reset made during the push is kept for the next sync", async () => {
  await saveGrade("deck", "a", "easy", NOW);
  during = (method) => method === "POST" && resetDeck("deck", NOW + 1);
  await syncAll();
  during = () => {};
  await syncIfUnsynced();
  expect(await loadDeck("deck")).toEqual({});
  expect(remote?.data).toEqual({});
});

test("deck titles are never sent", async () => {
  noteDecks([{ id: "deck", title: "Deck title", cards: [] }]);
  await saveGrade("deck", "a", "easy", NOW);
  expect(storage.get("daily:titles")).toContain("Deck title");
  await syncAll();
  expect(remote?.history).toEqual({ [TODAY]: { deck: 1 } });
  expect(JSON.stringify(remote)).not.toContain("Deck title");
});

test("a grade made during the pull is merged and sent", async () => {
  remote = { data: { "deck::b": easy(NOW) } };
  during = (method) => method === "GET" && saveGrade("deck", "a", "hard", NOW);
  await syncAll();
  expect(Object.keys(await loadDeck("deck")).sort()).toEqual(["a", "b"]);
  expect(remote?.data).toHaveProperty("deck::a");
  expect(await getUnsynced()).toBeNull();
});

test("a grade queued while the merge runs is saved on top of it", async () => {
  remote = { data: { "deck::b": easy(NOW) } };
  let grade: Promise<unknown> | undefined;
  const getItem = storage.get.bind(storage);
  // The merge is the first to read the deck, so this lands inside it.
  const read = spyOn(storage, "get").mockImplementation((k) => {
    if (k === "drill:deck") grade ??= saveGrade("deck", "a", "hard", NOW);
    return getItem(k);
  });
  await syncAll();
  await grade;
  read.mockRestore();
  expect(Object.keys(await loadDeck("deck")).sort()).toEqual(["a", "b"]);
  expect(await loadDayLog()).toEqual({ [TODAY]: 2 });
  expect(await getUnsynced()).not.toBeNull();
});

test("a grade made during the push survives and stays flagged for the next sync", async () => {
  await saveGrade("deck", "a", "easy", NOW);
  during = (method) => method === "POST" && saveGrade("deck", "b", "hard", NOW);
  await syncAll();
  expect(Object.keys(await loadDeck("deck")).sort()).toEqual(["a", "b"]);
  expect(remote?.data).not.toHaveProperty("deck::b");
  expect(await getUnsynced()).not.toBeNull();

  during = () => {};
  await syncIfUnsynced();
  expect(remote?.data).toHaveProperty("deck::b");
  expect(await getUnsynced()).toBeNull();
});

test("calls during a sync share one follow-up, and syncs never overlap", async () => {
  let more: Promise<unknown>[] = [];
  during = () => { if (!more.length) more = [syncAll(), syncAll(), syncAll()]; };
  await syncAll();
  await Promise.all(more);
  expect(requests).toEqual(["GET", "POST", "GET", "POST"]);
});

test("a failed sync flags the device, stays quiet, and the next one retries", async () => {
  const warn = spyOn(console, "warn").mockImplementation(() => {});
  during = () => { throw new Error("offline"); };
  await expect(syncAll()).rejects.toThrow("offline");
  expect(await getUnsynced()).not.toBeNull();
  await syncIfUnsynced();
  expect(warn).toHaveBeenCalledTimes(1);
  warn.mockRestore();

  during = () => {};
  await syncIfUnsynced();
  expect(remote).not.toBeNull();
  expect(await getUnsynced()).toBeNull();
});

test("the unsynced flag is not taken for a deck", async () => {
  await markUnsynced();
  expect(await syncAll()).toEqual({ cards: 0 });
  expect(remote?.data).toEqual({});
});

test("connecting with replace takes the remote progress whole", async () => {
  await setWord("");
  const plan = { active: ["other"], graduated: [], at: 1 };
  remote = { data: { "deck::b": easy(NOW) }, daily: { log: {}, plan } };
  await updatePlan(() => ({ active: ["deck"], graduated: [], at: NOW }));
  await saveGrade("deck", "a", "hard", NOW);
  await resetDeck("deck", NOW + 1);
  await connect(WORD, "replace");
  expect(await loadDeck("deck")).toEqual({ b: easy(NOW) });
  expect(await loadPlan()).toEqual(plan);
  expect(await loadDayLog()).toEqual({ [TODAY]: 1 });
  expect(await getWord()).toBe(WORD);
});

test("a hold stops local changes from syncing until it ends", async () => {
  const page = { addEventListener() {}, removeEventListener() {} };
  Object.assign(globalThis, { window: page, document: page });
  jest.useFakeTimers();
  const stop = startAutoSync();
  try {
    await syncAll();
    requests = [];

    await saveGrade("deck", "a", "easy", NOW);
    const release = holdAutoSync();
    await saveGrade("deck", "b", "easy", NOW);
    jest.advanceTimersByTime(60_000);
    await settled();
    expect(requests).toEqual([]);

    release();
    await settled();
    expect(requests).toEqual(["GET", "POST"]);

    await saveGrade("deck", "c", "easy", NOW);
    jest.advanceTimersByTime(60_000);
    await settled();
    expect(requests).toEqual(["GET", "POST", "GET", "POST"]);
  } finally {
    stop();
    jest.useRealTimers();
    Reflect.deleteProperty(globalThis, "window");
    Reflect.deleteProperty(globalThis, "document");
  }
});

test("the widget gets the day log at page start, after a grade and after a sync", async () => {
  const globals = globalThis as Record<string, unknown>;
  const posted: { type: string; payload: { count: number } }[] = [];
  globals.ReactNativeWebView = { postMessage: (m: string) => posted.push(JSON.parse(m)) };
  const counts = () => posted.map((m) => [m.type, m.payload.count]);
  const now = Date.now();

  try {
    await saveGrade("java", "before", "easy", now);
    startWidget()();
    await settled();
    expect(counts()).toEqual([]);

    globals.__DRILLY_SHELL__ = { version: "1.0.0", build: "1", features: ["widget"] };
    startWidget()();
    await settled();
    await saveGrade("java", "after", "easy", now);
    remote = { data: { "java::elsewhere": easy(now) } };
    await syncAll();
    expect(counts()).toEqual([["widget", 1], ["widget", 2], ["widget", 3]]);
  } finally {
    delete globals.__DRILLY_SHELL__;
    delete globals.ReactNativeWebView;
  }
});

test("the widget's decks follow grades, sync, resets and the plan", async () => {
  const globals = globalThis as Record<string, unknown>;
  const posted: { payload: { decks: { title: string; pct: number }[] } }[] = [];
  const last = () => posted.at(-1)?.payload.decks;
  globals.ReactNativeWebView = { postMessage: (m: string) => posted.push(JSON.parse(m)) };
  globals.__DRILLY_SHELL__ = { version: "1.0.0", build: "1", features: ["widget"] };
  const cards = ["a", "b"].map((key) => (
    { key, question: key, answer: "", topic: "", number: "", itemId: 1 }
  ));
  const now = Date.now();
  const other = { id: "other", title: "Other", pct: 40 };

  try {
    // Last known: this page has not loaded the deck.
    storage.set("daily:standings", JSON.stringify([other]));
    await updatePlan(() => ({ active: ["widget-deck", "other"], graduated: [], at: now }));
    expect(last()).toEqual([{ title: "Other", pct: 40 }]);

    noteDecks([{ id: "widget-deck", title: "Widget deck", cards }]);
    await settled();
    expect(last()).toEqual([{ title: "Widget deck", pct: 0 }, { title: "Other", pct: 40 }]);

    await saveGrade("widget-deck", "a", "easy", now);
    // A label whose card is gone counts for nothing, as on Today.
    await saveGrade("widget-deck", "retitled", "easy", now);
    expect(last()?.[0].pct).toBe(50);

    remote = { data: { "widget-deck::b": easy(now) } };
    await syncAll();
    expect(last()?.[0].pct).toBe(100);

    await resetDeck("widget-deck", now + 1);
    expect(last()?.[0].pct).toBe(0);

    await updatePlan((plan) => ({ ...plan, active: ["widget-deck"], at: now + 2 }));
    expect(last()).toEqual([{ title: "Widget deck", pct: 0 }]);
  } finally {
    delete globals.__DRILLY_SHELL__;
    delete globals.ReactNativeWebView;
  }
});

test("a widget choice is posted at once, kept, and never synced", async () => {
  const globals = globalThis as Record<string, unknown>;
  const posted: { payload: { opts: object } }[] = [];
  globals.ReactNativeWebView = { postMessage: (m: string) => posted.push(JSON.parse(m)) };
  globals.__DRILLY_SHELL__ = { version: "1.0.0", build: "1", features: ["widget"] };

  try {
    await Promise.all([updateWidgetOptions({ tap: "home" }), updateWidgetOptions({ week: false })]);
    const chosen = {
      tap: "home", decks: true, week: false, wide: "decks", message: true, colour: "accents", outline: true,
      outlineDone: true,
    };
    expect(posted.map((m) => m.payload.opts)).toEqual([{ ...chosen, week: true }, chosen]);
    expect(await loadWidgetOptions()).toEqual(chosen as never);
    expect(await getUnsynced()).toBeNull();

    await syncAll();
    expect(JSON.stringify(remote)).not.toContain("widget");
    expect(posted.at(-1)?.payload.opts).toEqual(chosen);
  } finally {
    delete globals.__DRILLY_SHELL__;
    delete globals.ReactNativeWebView;
  }
});

const YESTERDAY = NOW - 24 * 60 * 60 * 1000;
const label = (at: number) => JSON.stringify({ a: easy(at), b: easy(at) });

test("the history starts from the labels, before the first grade replaces one", async () => {
  storage.set("drill:deck", label(YESTERDAY));
  await saveGrade("deck", "a", "easy", NOW);
  const history = { [dayKey(YESTERDAY)]: { deck: 2 }, [TODAY]: { deck: 1 } };
  expect(await loadHistory()).toEqual(history);

  // Yesterday has one label left. Neither that nor a sync lowers its count.
  await syncAll();
  await syncAll();
  expect(await loadHistory()).toEqual(history);
  expect(remote?.history).toEqual(history);
});

test("a reset keeps the history, even one not yet worked out", async () => {
  storage.set("drill:deck", label(YESTERDAY));
  await resetDeck("deck", NOW);
  await syncAll();
  expect(await loadDeck("deck")).toEqual({});
  expect(remote?.history).toEqual({ [dayKey(YESTERDAY)]: { deck: 2 } });
});

test("another device's reset keeps the days this one drilled", async () => {
  storage.set("drill:deck", label(YESTERDAY));
  const daily = { log: {}, plan: { active: [], graduated: [], at: 0 }, resets: { deck: NOW } };
  remote = { data: {}, daily };
  await syncAll();
  expect(await loadDeck("deck")).toEqual({});
  expect(await loadHistory()).toEqual({ [dayKey(YESTERDAY)]: { deck: 2 } });
});

test("two devices that drill one deck on one day converge on the cards both did", async () => {
  remote = {
    data: { "deck::b": easy(NOW), "deck::c": easy(NOW) },
    history: { "2026-06-01": { gone: 7 }, [TODAY]: { deck: 2 } },
  };
  await saveGrade("deck", "a", "easy", NOW);
  await syncAll();
  const history = { "2026-06-01": { gone: 7 }, [TODAY]: { deck: 3 } };
  expect(await loadHistory()).toEqual(history);
  expect(remote?.history).toEqual(history);
});

test("a server with no history gets this device's, and their labels fill in the rest", async () => {
  // Their label is older than ours, so the merge drops it but its day still counts.
  remote = { data: { "deck::a": easy(YESTERDAY) } };
  await saveGrade("deck", "a", "easy", NOW);
  await syncAll();
  expect(remote?.history).toEqual({ [dayKey(YESTERDAY)]: { deck: 1 }, [TODAY]: { deck: 1 } });
});

test("connecting with replace takes the remote history with its log", async () => {
  await saveGrade("mine", "a", "easy", NOW);
  const daily = { log: {}, plan: { active: [], graduated: [], at: 0 } };
  remote = { data: {}, daily, history: { "2026-06-01": { theirs: 7 } } };
  await connect(WORD, "replace");
  expect(await loadHistory()).toEqual({ "2026-06-01": { theirs: 7 } });
});

test("a history too large for the server does not fail the sync", async () => {
  const warn = spyOn(console, "warn").mockImplementation(() => {});
  const reply = spyOn(globalThis, "fetch").mockImplementation((async (_: string, init?: RequestInit) =>
    Response.json(init?.method === "POST" ? { ok: true, historyTooLarge: true } : { exists: false })
  ) as unknown as typeof fetch);
  await saveGrade("deck", "a", "easy", NOW);
  expect(await syncAll()).toEqual({ cards: 1 });
  expect(await getUnsynced()).toBeNull();
  expect(warn).toHaveBeenCalledTimes(1);
  reply.mockRestore();
  warn.mockRestore();
});

test("history that cannot be read is not saved over", async () => {
  await saveGrade("deck", "a", "easy", NOW);
  const getItem = storage.get.bind(storage);
  const read = spyOn(storage, "get").mockImplementation((k) => {
    if (k === "daily:history") throw new Error("unreadable");
    return getItem(k);
  });
  await expect(syncAll()).rejects.toThrow("unreadable");
  read.mockRestore();
  expect(await loadHistory()).toEqual({ [TODAY]: { deck: 1 } });
});

test("a drilled deck keeps its title after it leaves the plan and the manifest", async () => {
  await updatePlan(() => ({ active: ["planned"], graduated: [], at: NOW }));
  await saveGrade("planned", "a", "easy", NOW);
  await rememberTitles([{ id: "planned", title: "Planned" }, { id: "unused", title: "Unused" }]);
  // Drilled on its own page, so never in the plan.
  noteDecks([{ id: "single", title: "Single", cards: [] }]);
  await saveGrade("single", "a", "easy", NOW);
  await saveGrade("single", "b", "easy", NOW);

  await updatePlan(() => ({ active: [], graduated: [], at: NOW + 1 }));
  expect(await rememberTitles([])).toEqual({ planned: "Planned", single: "Single" });
  expect(await loadDrilledBetween(TODAY, TODAY)).toEqual([
    { id: "single", title: "Single", cards: 2, days: { [TODAY]: 2 } },
    { id: "planned", title: "Planned", cards: 1, days: { [TODAY]: 1 } },
  ]);
});
