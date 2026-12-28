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
  /**
   * How the widget shows cards owed and a day done. The colours of each are in
   * Palette.kt, and a new one needs a new app.
   */
  colour: "accents" | "classic" | "loud" | "reward" | "solid";
}

export const WIDGET_OPTION_DEFAULTS: WidgetOptions = {
  tap: "today",
  decks: true,
  week: true,
  wide: "decks",
  message: true,
  colour: "accents",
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
  };
}

/** The first versions of the Android app whose widget reads the options, and the colour. */
const OPTIONS_SINCE = "0.4.3";
const COLOUR_SINCE = "0.4.4";

/** Says which options the widget of an older app ignores, if any. */
export function widgetOptionsNote(appVersion: string): string | null {
  try {
    if (isNewer(OPTIONS_SINCE, appVersion)) {
      return `Your app is version ${appVersion}. Colour takes effect from ${COLOUR_SINCE}, the rest from ${OPTIONS_SINCE}.`;
    }
    if (isNewer(COLOUR_SINCE, appVersion)) {
      return `Your app is version ${appVersion}. Colour takes effect from ${COLOUR_SINCE}.`;
    }
    return null;
  } catch {
    // Not a version number, so there is nothing to say about it.
    return null;
  }
}
