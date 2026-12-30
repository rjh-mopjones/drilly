import { expect, test } from "bun:test";
import {
  parseWidgetOptions, WIDGET_OPTION_DEFAULTS, widgetOptionsNote, type WidgetOptions,
} from "./widgetOptions";

test("anything that is not a set of options gives the defaults", () => {
  for (const stored of [undefined, null, "today", 1, [], {}]) {
    expect(parseWidgetOptions(stored)).toEqual(WIDGET_OPTION_DEFAULTS);
  }
});

test("keeps every valid choice", () => {
  const chosen: WidgetOptions = {
    tap: "home", decks: false, week: false, wide: "week", message: false, colour: "solid",
    outline: false, outlineDone: false,
  };
  expect(parseWidgetOptions(chosen)).toEqual(chosen);
});

test("replaces only the invalid choices, and drops unknown keys", () => {
  const stored = {
    tap: "https://example.com", decks: "false", week: 0, wide: "week", colour: "blue", outline: "off", outlineDone: 0, extra: 1,
  };
  expect(parseWidgetOptions(stored)).toEqual({ ...WIDGET_OPTION_DEFAULTS, wide: "week" });
});

test("an older app is told only what it lacks", () => {
  expect(widgetOptionsNote("0.4.2")).toEndWith(
    "for: these options (0.4.3), colour (0.4.4), last seven days under the decks at 4x2 (0.4.5), outline off (0.4.7), outline until done (0.4.8).",
  );
  expect(widgetOptionsNote("0.4.7")).toBe(
    "Your app is version 0.4.7. It needs an update for: outline until done (0.4.8).",
  );
  expect(["0.4.8", "0.5.0", "1.0.0", ""].map(widgetOptionsNote)).toEqual([null, null, null, null]);
});
