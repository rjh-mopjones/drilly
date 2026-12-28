import { beforeEach, expect, mock, test } from "bun:test";
import type { Req, Res } from "./_shared";

/**
 * Runs the real handler against an in-memory store. The leading underscore keeps
 * Vercel from turning this file into an endpoint.
 */
const store = new Map<string, unknown>();
let allowed = true;

class FakeRedis {
  async mget(...keys: string[]) {
    return keys.map((k) => store.get(k) ?? null);
  }
  async mset(values: Record<string, unknown>) {
    for (const [k, v] of Object.entries(values)) store.set(k, v);
  }
}
class FakeRatelimit {
  static slidingWindow() {}
  async limit() {
    return { success: allowed };
  }
}
mock.module("@upstash/redis", () => ({ Redis: FakeRedis }));
mock.module("@upstash/ratelimit", () => ({ Ratelimit: FakeRatelimit }));
process.env.KV_REST_API_URL = "https://store.invalid";
process.env.KV_REST_API_TOKEN = "stub";
const { default: handler } = await import("./drill-sync");

const WORD = "example-word";
const data = { "deck::card": { label: "easy", at: 1 } };
const daily = {
  log: { "2026-06-18": 60 },
  plan: { active: ["deck"], graduated: [], at: 5 },
};

async function call(req: Partial<Req>) {
  const out = { status: 0, body: undefined as unknown };
  const res: Res = {
    status(code) { out.status = code; return res; },
    json(body) { out.body = body; },
    setHeader() {},
  };
  await handler({ query: {}, headers: {}, ...req }, res);
  return out;
}
const get = () => call({ method: "GET", query: { word: WORD } });
const post = (body: object) => call({ method: "POST", body: { word: WORD, ...body } });

beforeEach(() => {
  store.clear();
  allowed = true;
});

test("stores the daily blob under its own key and returns it", async () => {
  expect((await post({ data, daily })).status).toBe(200);
  expect([...store.keys()]).toEqual([`drill:v1:${WORD}`, `daily:v1:${WORD}`]);
  expect((await get()).body).toEqual({ exists: true, cards: 1, data, daily });
});

test("an older app that posts cards alone leaves the daily blob in place", async () => {
  await post({ data, daily });
  await post({ data: {} });
  expect((await get()).body).toEqual({ exists: true, cards: 0, data: {}, daily });
});

test("stores and returns deck resets", async () => {
  const withResets = { ...daily, resets: { deck: 7 } };
  expect((await post({ data, daily: withResets })).status).toBe(200);
  expect((await get()).body).toMatchObject({ daily: withResets });
});

test("a word with cards and no daily blob reads as it did before", async () => {
  store.set(`drill:v1:${WORD}`, data);
  expect((await get()).body).toEqual({ exists: true, cards: 1, data });
});

test.each([
  null,
  [],
  { log: {} },
  { ...daily, log: { today: 1 } },
  { ...daily, log: { "2026-06-18": "60" } },
  { ...daily, plan: { active: [1], graduated: [], at: 5 } },
  { ...daily, plan: { active: [], graduated: [] } },
  { ...daily, resets: [1] },
  { ...daily, resets: { deck: "7" } },
])("rejects a malformed daily blob without storing anything: %j", async (bad) => {
  expect((await post({ data, daily: bad })).status).toBe(400);
  expect(store.size).toBe(0);
});

test("rejects an oversized daily blob without storing anything", async () => {
  const plan = { ...daily.plan, graduated: ["x".repeat(64 * 1024)] };
  expect((await post({ data, daily: { ...daily, plan } })).status).toBe(413);
  expect(store.size).toBe(0);
});

test("stays rate limited", async () => {
  allowed = false;
  expect((await post({ data, daily })).status).toBe(429);
  expect(store.size).toBe(0);
});
