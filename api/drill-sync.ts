import { first, redis, withinRateLimit, WORD, type Req, type Res } from "./_shared";

/**
 * Drill progress sync, keyed by a memorable word.
 *
 * The word is the only credential, by design: there is no account and no second
 * factor. That makes two things load-bearing here, because the endpoint is
 * public on a public site — the rate limit, and the fact that a word is only
 * ever a key into an opaque blob of flashcard labels.
 *
 * The daily drill's day log and deck plan have a key of their own. A cached copy
 * of the app from before they existed posts cards alone, and must not erase them.
 * The deck history has its own key for the same reason, and because it only grows.
 */

const KEY = (word: string) => `drill:v1:${word}`;
const DAILY_KEY = (word: string) => `daily:v1:${word}`;
const HISTORY_KEY = (word: string) => `history:v1:${word}`;
/** ~14k cards at ~50 bytes each, with headroom. Rejects abuse, not real use. */
const MAX_BYTES = 512 * 1024;
/** About ten years of days, and every deck graduated. */
const MAX_DAILY_BYTES = 64 * 1024;
/** About 13 years of drilling six decks every day, at 110 bytes a day. */
const MAX_HISTORY_BYTES = 512 * 1024;

interface Daily {
  log: Record<string, number>;
  plan: { active: string[]; graduated: string[]; at: number };
  /** When each deck was last reset. Absent until one has been. */
  resets?: Record<string, number>;
}

/** Cards counted per deck, by source id, for each day. */
type History = Record<string, Record<string, number>>;

const DAY = /^\d{4}-\d{2}-\d{2}$/;

const isObject = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);

const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === "string");

function isDaily(v: unknown): v is Daily {
  if (!isObject(v) || !isObject(v.log) || !isObject(v.plan)) return false;
  const { log, plan, resets = {} } = v;
  return (
    Object.entries(log).every(
      ([day, count]) => DAY.test(day) && Number.isFinite(count),
    ) &&
    isStringArray(plan.active) &&
    isStringArray(plan.graduated) &&
    Number.isFinite(plan.at) &&
    isObject(resets) &&
    Object.values(resets).every(Number.isFinite)
  );
}

const isHistory = (v: unknown): v is History =>
  isObject(v) &&
  Object.entries(v).every(
    ([day, decks]) =>
      DAY.test(day) && isObject(decks) && Object.values(decks).every(Number.isFinite),
  );

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");

  const r = redis();
  if (!r) {
    return res.status(503).json({ error: "Sync is not configured on this deployment." });
  }

  if (!(await withinRateLimit(req))) {
    return res.status(429).json({ error: "Too many requests. Wait a minute." });
  }

  const word = first(
    req.method === "GET"
      ? req.query.word
      : ((req.body as { word?: string } | undefined)?.word ?? ""),
  )
    .trim()
    .toLowerCase();

  if (!WORD.test(word)) {
    return res.status(400).json({
      error: "Words are 8 to 64 characters, letters, numbers and hyphens.",
    });
  }

  if (req.method === "GET") {
    const [data, daily, history] = await r.mget<
      [Record<string, { label: string; at: number }> | null, Daily | null, History | null]
    >(KEY(word), DAILY_KEY(word), HISTORY_KEY(word));
    if (!data) return res.status(200).json({ exists: false });
    return res.status(200).json({
      exists: true,
      cards: Object.keys(data).length,
      data,
      ...(daily && { daily }),
      ...(history && { history }),
    });
  }

  if (req.method === "POST") {
    const body = req.body as
      | { data?: unknown; daily?: unknown; history?: unknown }
      | undefined;
    const data = body?.data;
    if (!data || typeof data !== "object") {
      return res.status(400).json({ error: "Missing progress payload." });
    }
    const serialised = JSON.stringify(data);
    if (serialised.length > MAX_BYTES) {
      return res.status(413).json({ error: "Progress payload is too large." });
    }
    const daily = body?.daily;
    if (daily !== undefined && !isDaily(daily)) {
      return res.status(400).json({ error: "Malformed daily progress." });
    }
    if (daily && JSON.stringify(daily).length > MAX_DAILY_BYTES) {
      return res.status(413).json({ error: "Daily progress is too large." });
    }
    const history = body?.history;
    if (history !== undefined && !isHistory(history)) {
      return res.status(400).json({ error: "Malformed deck history." });
    }
    // It only grows, so rejecting the request would fail every later sync as well.
    // The stored copy stays as it is, and the rest is saved.
    const historyFits = !history || JSON.stringify(history).length <= MAX_HISTORY_BYTES;
    await r.mset({
      [KEY(word)]: data,
      ...(daily && { [DAILY_KEY(word)]: daily }),
      ...(history && historyFits && { [HISTORY_KEY(word)]: history }),
    });
    return res.status(200).json({
      ok: true,
      cards: Object.keys(data as object).length,
      ...(!historyFits && { historyTooLarge: true }),
    });
  }

  return res.status(405).json({ error: "Method not allowed." });
}
