import { afterEach, expect, test } from "bun:test";
import { findUpdate, isNewer } from "./appUpdate";

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

function release(body: unknown, status = 200): string[] {
  const urls: string[] = [];
  globalThis.fetch = (async (url: string) => {
    urls.push(url);
    return Response.json(body, { status });
  }) as unknown as typeof fetch;
  return urls;
}

test("compares versions by number, not as text", () => {
  expect(isNewer("v0.10.0", "0.9.0")).toBe(true);
  expect(isNewer("v1.0.0", "0.9.9")).toBe(true);
  expect(isNewer("v0.4.1", "0.4.0")).toBe(true);
  expect(isNewer("v0.4.0", "0.4.0")).toBe(false);
  expect(isNewer("v0.3.9", "0.4.0")).toBe(false);
  expect(isNewer("v0.9.9", "1.0.0")).toBe(false);
});

test("refuses what is not a version rather than calling it up to date", () => {
  expect(() => isNewer("latest", "0.4.0")).toThrow();
  expect(() => isNewer("v0.5.0", "")).toThrow();
});

test("finds a newer release", async () => {
  release({ tag_name: "v0.5.0" });
  expect(await findUpdate("0.4.0")).toBe("v0.5.0");
  expect(await findUpdate("0.5.0")).toBeNull();
});

test("a failed or odd answer is an error, not up to date", async () => {
  release({ message: "Not Found" }, 404);
  await expect(findUpdate("0.4.0")).rejects.toThrow();
  release({});
  await expect(findUpdate("0.4.0")).rejects.toThrow();
});

test("each check has its own URL, so the service worker cannot reuse an answer", async () => {
  const urls = release({ tag_name: "v0.5.0" });
  await findUpdate("0.4.0");
  await Bun.sleep(2);
  await findUpdate("0.4.0");
  expect(new Set(urls).size).toBe(2);
});
