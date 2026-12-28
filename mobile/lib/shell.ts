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
