import { afterEach, expect, test } from "bun:test";
import {
  getShell, openPageScript, parseShellMessage, pathForLink, postToShell, shellHas,
  shellInfoScript, updateStatusScript, UPDATE_EVENT, type UpdateStatus,
} from "./shell";

const INFO = { version: "1.2.3", build: "4", features: ["widget"] };
const globals = globalThis as Record<string, unknown>;

afterEach(() => {
  delete globals.__DRILLY_SHELL__;
  delete globals.ReactNativeWebView;
});

/** Runs an injected script against a stand-in window and returns its events. */
function run(script: string, page: Record<string, unknown> = {}) {
  const events: CustomEvent[] = [];
  page.dispatchEvent = (event: CustomEvent) => events.push(event);
  new Function("window", script)(page);
  return { page, events };
}

test("without the shell nothing is offered or posted", () => {
  expect(getShell()).toBeNull();
  expect(shellHas("widget")).toBe(false);
  expect(() => postToShell({ type: "installUpdate" })).not.toThrow();
});

test("a malformed shell object counts as absent", () => {
  for (const shell of [null, 1, {}, { version: "1.2.3" }, { features: ["widget"] }]) {
    globals.__DRILLY_SHELL__ = shell;
    expect(shellHas("widget")).toBe(false);
  }
});

test("offers only the features the shell lists", () => {
  globals.__DRILLY_SHELL__ = INFO;
  expect(shellHas("widget")).toBe(true);
  expect(shellHas("installUpdate")).toBe(false);
});

test("the info script sets the object and announces it once", () => {
  const first = run(shellInfoScript(INFO));
  expect(first.page.__DRILLY_SHELL__).toEqual(INFO);
  expect(first.events).toHaveLength(1);

  const again = run(shellInfoScript({ ...INFO, version: "9.9.9" }), first.page);
  expect(again.page.__DRILLY_SHELL__).toEqual(INFO);
  expect(again.events).toHaveLength(0);
});

test("the update script carries the status as the event detail", () => {
  const status: UpdateStatus = { status: "downloading", progress: 40 };
  const [event] = run(updateStatusScript(status)).events;
  expect(event.type).toBe(UPDATE_EVENT);
  expect(event.detail).toEqual(status);
});

test("a posted message parses back to itself", () => {
  let sent = "";
  globals.ReactNativeWebView = { postMessage: (m: string) => { sent = m; } };
  const message = {
    type: "widget" as const,
    payload: { v: 1 as const, day: "2026-06-18", count: 3, quota: 100, streaks: [2, 1, 0, 0] },
  };
  postToShell(message);
  expect(parseShellMessage(sent)).toEqual(message);
});

test("ignores malformed and unknown messages", () => {
  for (const data of ["", "{", "null", "1", "{}", '{"type":"widget"}', '{"type":"other"}']) {
    expect(parseShellMessage(data)).toBeNull();
  }
});

test("an install message carries nothing the page can choose", () => {
  expect(parseShellMessage('{"type":"installUpdate","url":"https://example.com/x.apk"}'))
    .toEqual({ type: "installUpdate" });
});

test("a link opens the library and the daily drill's pages", () => {
  expect(pathForLink("drilly://home")).toBe("/");
  expect(pathForLink("drilly://today")).toBe("/today");
  expect(pathForLink("drilly://today/")).toBe("/today");
  expect(pathForLink("drilly://today/session")).toBe("/today/session");
});

test("any other link is ignored", () => {
  for (const link of [
    null, "", "drilly://", "drilly:///", "drilly://home/settings", "drilly://today/decks",
    "drilly://settings", "drilly://todayish", "drilly:///today",
    "drilly://today/../settings", "drilly://today//example.com", "drilly://today@example.com",
    "drilly://today/session?next=https://example.com", "drilly://today/%2e%2e/settings",
    "drilly://example.com/today", "https://example.com/today", "other://today/session",
    " drilly://today", "drilly://today\n//example.com",
  ]) {
    expect(pathForLink(link)).toBeNull();
  }
});

test("opening a page leaves it alone when it is already showing", () => {
  const url = "https://example.com/today/session";
  const visits = (href: string) => {
    const visited: string[] = [];
    run(openPageScript(url), { location: { href, assign: (to: string) => visited.push(to) } });
    return visited;
  };
  expect(visits("https://example.com/settings")).toEqual([url]);
  expect(visits(url)).toEqual([]);
});
