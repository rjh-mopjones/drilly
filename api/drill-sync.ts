import { first, redis, withinRateLimit, WORD, type Req, type Res } from "./_shared";

/**
 * Drill progress sync, keyed by a memorable word.
 *
 * The word is the only credential, by design: there is no account and no second
 * factor. That makes two things load-bearing here, because the endpoint is
 * public on a public site — the rate limit, and the fact that a word is only
 * ever a key into an opaque blob of flashcard labels.
 */

const KEY = (word: string) => `drill:v1:${word}`;
/** ~14k cards at ~50 bytes each, with headroom. Rejects abuse, not real use. */
const MAX_BYTES = 512 * 1024;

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
    const data = await r.get<Record<string, { label: string; at: number }>>(KEY(word));
    if (!data) return res.status(200).json({ exists: false });
    return res.status(200).json({
      exists: true,
      cards: Object.keys(data).length,
      data,
    });
  }

  if (req.method === "POST") {
    const body = req.body as { data?: unknown } | undefined;
    const data = body?.data;
    if (!data || typeof data !== "object") {
      return res.status(400).json({ error: "Missing progress payload." });
    }
    const serialised = JSON.stringify(data);
    if (serialised.length > MAX_BYTES) {
      return res.status(413).json({ error: "Progress payload is too large." });
    }
    await r.set(KEY(word), data);
    return res.status(200).json({
      ok: true,
      cards: Object.keys(data as object).length,
    });
  }

  return res.status(405).json({ error: "Method not allowed." });
}
