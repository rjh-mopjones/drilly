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
  };
  expect(parseWidgetOptions(chosen)).toEqual(chosen);
});

test("replaces only the invalid choices, and drops unknown keys", () => {
  const stored = { tap: "https://example.com", decks: "false", week: 0, wide: "week", colour: "blue", extra: 1 };
  expect(parseWidgetOptions(stored)).toEqual({ ...WIDGET_OPTION_DEFAULTS, wide: "week" });
});

test("an older app is told only about the options it ignores", () => {
  expect(widgetOptionsNote("0.4.2")).toContain("Colour takes effect from 0.4.4, the rest from 0.4.3");
  expect(widgetOptionsNote("0.4.3")).toEndWith("0.4.3. Colour takes effect from 0.4.4.");
  expect(["0.4.4", "0.5.0", "1.0.0", ""].map(widgetOptionsNote)).toEqual([null, null, null, null]);
});
