import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

/**
 * Shared by every function in api/. The leading underscore keeps Vercel from
 * turning this file into an endpoint of its own.
 *
 * The Upstash Marketplace integration injects KV_* names rather than the
 * UPSTASH_REDIS_REST_* pair that Redis.fromEnv() looks for, so the client is
 * constructed explicitly. fromEnv() would throw at runtime here.
 */

const url = process.env.KV_REST_API_URL;
const token = process.env.KV_REST_API_TOKEN;

/** Lazy: the module must import cleanly even when env vars are absent. */
let _redis: Redis | null = null;
export function redis(): Redis | null {
  if (!url || !token) return null;
  if (!_redis) _redis = new Redis({ url, token });
  return _redis;
}

let _limiter: Ratelimit | null = null;
function limiter(): Ratelimit | null {
  const r = redis();
  if (!r) return null;
  if (!_limiter) {
    _limiter = new Ratelimit({
      redis: r,
      // Generous for a human, hostile to someone enumerating words.
      limiter: Ratelimit.slidingWindow(30, "1 m"),
      prefix: "drill:rl",
    });
  }
  return _limiter;
}

/** Matches the client's normalise(): lowercase, trimmed, 8-64 chars. */
export const WORD = /^[a-z0-9][a-z0-9-]{7,63}$/;

export interface Req {
  method?: string;
  query: Record<string, string | string[] | undefined>;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}
export interface Res {
  status(code: number): Res;
  json(body: unknown): void;
  setHeader(k: string, v: string): void;
}

export const first = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v[0] : v) ?? "";

/** One budget per caller IP across every endpoint that takes a word. */
export async function withinRateLimit(req: Req): Promise<boolean> {
  const rl = limiter();
  if (!rl) return true;
  const ip =
    first(req.headers["x-forwarded-for"]).split(",")[0].trim() || "unknown";
  const { success } = await rl.limit(ip);
  return success;
}
