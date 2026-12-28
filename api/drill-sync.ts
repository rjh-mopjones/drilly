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
 */

const KEY = (word: string) => `drill:v1:${word}`;
const DAILY_KEY = (word: string) => `daily:v1:${word}`;
/** ~14k cards at ~50 bytes each, with headroom. Rejects abuse, not real use. */
const MAX_BYTES = 512 * 1024;
/** About ten years of days, and every deck graduated. */
const MAX_DAILY_BYTES = 64 * 1024;

interface Daily {
  log: Record<string, number>;
  plan: { active: string[]; graduated: string[]; at: number };
  /** When each deck was last reset. Absent until one has been. */
  resets?: Record<string, number>;
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);

const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === "string");

function isDaily(v: unknown): v is Daily {
  if (!isObject(v) || !isObject(v.log) || !isObject(v.plan)) return false;
  const { log, plan, resets = {} } = v;
  return (
    Object.entries(log).every(
      ([day, count]) => /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(count),
    ) &&
    isStringArray(plan.active) &&
    isStringArray(plan.graduated) &&
    Number.isFinite(plan.at) &&
    isObject(resets) &&
    Object.values(resets).every(Number.isFinite)
  );
}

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
    const [data, daily] = await r.mget<
      [Record<string, { label: string; at: number }> | null, Daily | null]
    >(KEY(word), DAILY_KEY(word));
    if (!data) return res.status(200).json({ exists: false });
    return res.status(200).json({
      exists: true,
      cards: Object.keys(data).length,
      data,
      ...(daily && { daily }),
    });
  }

  if (req.method === "POST") {
    const body = req.body as { data?: unknown; daily?: unknown } | undefined;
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
    await r.mset({ [KEY(word)]: data, ...(daily && { [DAILY_KEY(word)]: daily }) });
    return res.status(200).json({
      ok: true,
      cards: Object.keys(data as object).length,
    });
  }

  return res.status(405).json({ error: "Method not allowed." });
}
