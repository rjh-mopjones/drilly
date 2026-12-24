import { redis, withinRateLimit, WORD, type Req, type Res } from "./_shared";

/**
 * Sources that only some sync words can see.
 *
 * The markdown and cheat sheets never reach the public repo or the static
 * deploy: they are uploaded to Redis from a separate private repository and served only here,
 * to a word on the access list. Nothing in this file says which sources exist
 * or who may read them.
 *
 * Every refusal is the same 404, so a caller cannot tell a wrong word from a
 * word with no private sources, or a missing source from a forbidden one.
 */

/** Hash: word → the source ids it may read, or ["*"] for all of them. */
const ACCESS = "private:v1:access";
/** The private manifest: an array of source configs. */
const MANIFEST = "private:v1:manifest";
const MARKDOWN = (id: string) => `private:v1:md:${id}`;
/** A source's cheat sheet, a standalone HTML page. Not every source has one. */
const SHEET = (id: string) => `private:v1:sheet:${id}`;

/** The client tells a private source from a static one by this prefix. */
const FILE_PREFIX = "private/";

interface PrivateSource {
  id: string;
  [field: string]: unknown;
}

const canRead = (allowed: string[], id: string) =>
  allowed.includes("*") || allowed.includes(id);

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  const notFound = () => res.status(404).json({ error: "Not found." });

  const r = redis();
  if (!r) {
    return res.status(503).json({ error: "Not configured on this deployment." });
  }
  // POST only: a word in a query string ends up in logs and browser history.
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!(await withinRateLimit(req))) {
    return res.status(429).json({ error: "Too many requests. Wait a minute." });
  }

  const body = (req.body ?? {}) as { word?: unknown; id?: unknown; sheet?: unknown };
  const word = typeof body.word === "string" ? body.word.trim().toLowerCase() : "";
  if (!WORD.test(word)) return notFound();

  const allowed = await r.hget<string[]>(ACCESS, word);
  if (!Array.isArray(allowed) || allowed.length === 0) return notFound();

  if (body.id === undefined) {
    const manifest = (await r.get<PrivateSource[]>(MANIFEST)) ?? [];
    const sources = manifest
      .filter((s) => canRead(allowed, s.id))
      .map((s) => ({ ...s, file: FILE_PREFIX + s.id }));
    return res.status(200).json({ sources });
  }

  if (typeof body.id !== "string" || !canRead(allowed, body.id)) return notFound();
  if (body.sheet === true) {
    const html = await r.get<string>(SHEET(body.id));
    if (typeof html !== "string") return notFound();
    return res.status(200).json({ html });
  }
  const markdown = await r.get<string>(MARKDOWN(body.id));
  if (typeof markdown !== "string") return notFound();
  return res.status(200).json({ markdown });
}
