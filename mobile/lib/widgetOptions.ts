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
  /**
   * What a wide card shows when it is too short for the week above the decks: the
   * decks, with the week under them if it fits, or only the week.
   */
  wide: "decks" | "week";
  /** Whether the cards say how many are left. The pill always gives its count. */
  message: boolean;
  /**
   * How the widget shows cards owed and a day done. The colours of each are in
   * Palette.kt, and a new one needs a new app.
   */
  colour: "accents" | "classic" | "loud" | "reward" | "solid";
  /** Whether Accents draws its line round the widget. The others have none. */
  outline: boolean;
  /** Whether that line stays once the day is done. Off, it shows only what is owed. */
  outlineDone: boolean;
}

export const WIDGET_OPTION_DEFAULTS: WidgetOptions = {
  tap: "today",
  decks: true,
  week: true,
  wide: "decks",
  message: true,
  colour: "accents",
  outline: true,
  outlineDone: true,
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
    colour: pick("colour", ["accents", "classic", "loud", "reward", "solid"]),
    outline: pick("outline", [true, false]),
    outlineDone: pick("outlineDone", [true, false]),
  };
}

/** What each version of the Android app added to its widget. */
const ADDED = [
  ["0.4.3", "these options"],
  ["0.4.4", "colour"],
  ["0.4.5", "last seven days under the decks at 4x2"],
  ["0.4.7", "outline off"],
  ["0.4.8", "outline until done"],
] as const;

/** Says what the widget of an older app cannot do yet, if anything. */
export function widgetOptionsNote(appVersion: string): string | null {
  try {
    const missing = ADDED.filter(([since]) => isNewer(since, appVersion));
    if (missing.length === 0) return null;
    const list = missing.map(([since, what]) => `${what} (${since})`).join(", ");
    return `Your app is version ${appVersion}. It needs an update for: ${list}.`;
  } catch {
    // Not a version number, so there is nothing to say about it.
    return null;
  }
}
