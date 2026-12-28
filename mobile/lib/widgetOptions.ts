import { isNewer } from "./appUpdate";

/**
 * What the user can change about the Android widget. The page sends these with
 * every payload. The widget applies the same defaults, in WidgetState.kt, to any
 * that are missing or that it does not know.
 */
export interface WidgetOptions {
  /** Where a tap goes. The widget has its own link for each name. */
  tap: "today" | "session" | "home";
  /** Whether the wide card shows the active decks. */
  decks: boolean;
  /** Whether the wide card shows the last seven days. */
  week: boolean;
  /** Which of the two a wide card shows when it is too short for both. */
  wide: "decks" | "week";
  /** Whether the cards say how many are left. The pill always gives its count. */
  message: boolean;
}

export const WIDGET_OPTION_DEFAULTS: WidgetOptions = {
  tap: "today",
  decks: true,
  week: true,
  wide: "decks",
  message: true,
};

/** Keeps what is valid in stored options, with the default for the rest. */
export function parseWidgetOptions(value: unknown): WidgetOptions {
  const stored = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const pick = <T>(key: keyof WidgetOptions, allowed: T[]): T =>
    allowed.find((option) => option === stored[key]) ?? (WIDGET_OPTION_DEFAULTS[key] as T);
  return {
    tap: pick("tap", ["today", "session", "home"]),
    decks: pick("decks", [true, false]),
    week: pick("week", [true, false]),
    wide: pick("wide", ["decks", "week"]),
    message: pick("message", [true, false]),
  };
}

/** The first version of the Android app whose widget reads the options. */
export const WIDGET_OPTIONS_SINCE = "0.4.3";

export function ignoresWidgetOptions(appVersion: string): boolean {
  try {
    return isNewer(WIDGET_OPTIONS_SINCE, appVersion);
  } catch {
    // Not a version number, so there is nothing to say about it.
    return false;
  }
}
