import type { WidgetPayload } from "./daily";

/**
 * The contract between the page and the Android app that shows it.
 *
 * The app sets `window.__DRILLY_SHELL__` on the page, the page posts
 * `ShellMessage`s, and the app answers with `UPDATE_EVENT`s. Both sides import
 * this file, but an installed app keeps the copy it was built with while the
 * site moves on. So change names and shapes only by adding to them, and gate
 * anything new behind a new feature.
 *
 * On the website, and in app versions from before this file, the object is
 * absent and everything here does nothing.
 */

export type ShellFeature = "widget" | "installUpdate";

export interface ShellInfo {
  version: string;
  build: string;
  features: string[];
}

export type ShellMessage =
  | { type: "widget"; payload: WidgetPayload }
  | { type: "installUpdate" };

export type UpdateStatus =
  /** `progress` is 0..100, or null when the size is unknown. */
  | { status: "downloading"; progress: number | null }
  | { status: "installing" }
  /** The user came back from the system installer without updating. */
  | { status: "closed" }
  /** The app has opened the download in the browser instead. */
  | { status: "failed" };

/** Sent to the page as a CustomEvent whose `detail` is an `UpdateStatus`. */
export const UPDATE_EVENT = "drilly:update";
/** Sent to the page once `__DRILLY_SHELL__` is set. */
const READY_EVENT = "drilly:shell";

// ---------------------------------------------------------------------------
// Page side
// ---------------------------------------------------------------------------

interface ShellGlobals {
  __DRILLY_SHELL__?: Partial<ShellInfo>;
  ReactNativeWebView?: { postMessage?: (message: string) => void };
}

const globals = globalThis as ShellGlobals;

export function getShell(): ShellInfo | null {
  const shell = globals.__DRILLY_SHELL__;
  if (typeof shell?.version !== "string" || !Array.isArray(shell.features)) return null;
  return shell as ShellInfo;
}

export function shellHas(feature: ShellFeature): boolean {
  return getShell()?.features.includes(feature) ?? false;
}

export function postToShell(message: ShellMessage): void {
  globals.ReactNativeWebView?.postMessage?.(JSON.stringify(message));
}

/**
 * Called when the shell object arrives. On Android the script that sets it races
 * the page's own scripts, so it can be missing when the page starts.
 */
export function onShellReady(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(READY_EVENT, listener);
  return () => window.removeEventListener(READY_EVENT, listener);
}

// ---------------------------------------------------------------------------
// App side
// ---------------------------------------------------------------------------

/** Sets the shell object once per page, however often it is injected. */
export function shellInfoScript(info: ShellInfo): string {
  return `if (!window.__DRILLY_SHELL__) {
  window.__DRILLY_SHELL__ = ${JSON.stringify(info)};
  window.dispatchEvent(new CustomEvent(${JSON.stringify(READY_EVENT)}));
}
true;`;
}

export function updateStatusScript(status: UpdateStatus): string {
  const init = JSON.stringify({ detail: status });
  return `window.dispatchEvent(new CustomEvent(${JSON.stringify(UPDATE_EVENT)}, ${init})); true;`;
}

/**
 * The pages a `drilly://` link can open, by what follows the scheme. The widget's
 * links, in WidgetViews.kt, are the only ones the app sends itself.
 */
const LINKED_PAGES = new Map([
  ["home", "/"],
  ["today", "/today"],
  ["today/session", "/today/session"],
]);

/**
 * The path on the site for a link, or null for one the app does not follow. Any
 * other app can send one, so nothing in it is used beyond looking it up.
 */
export function pathForLink(link: string | null): string | null {
  const page = link?.match(/^drilly:\/\/(.+?)\/?$/)?.[1];
  return LINKED_PAGES.get(page ?? "") ?? null;
}

/** Goes to a page, or leaves it alone if it is the one already showing. */
export function openPageScript(url: string): string {
  const target = JSON.stringify(url);
  return `if (window.location.href !== ${target}) window.location.assign(${target}); true;`;
}

/** Null for anything that is not a known message. The widget checks its payload. */
export function parseShellMessage(data: string): ShellMessage | null {
  try {
    const message = JSON.parse(data);
    if (message?.type === "installUpdate") return { type: "installUpdate" };
    if (message?.type === "widget" && message.payload) {
      return { type: "widget", payload: message.payload };
    }
    return null;
  } catch {
    return null;
  }
}
