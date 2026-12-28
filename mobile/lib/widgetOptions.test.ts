import { expect, test } from "bun:test";
import {
  ignoresWidgetOptions, parseWidgetOptions, WIDGET_OPTION_DEFAULTS, type WidgetOptions,
} from "./widgetOptions";

test("anything that is not a set of options gives the defaults", () => {
  for (const stored of [undefined, null, "today", 1, [], {}]) {
    expect(parseWidgetOptions(stored)).toEqual(WIDGET_OPTION_DEFAULTS);
  }
});

test("keeps every valid choice", () => {
  const chosen: WidgetOptions = {
    tap: "home", decks: false, week: false, wide: "week", message: false,
  };
  expect(parseWidgetOptions(chosen)).toEqual(chosen);
});

test("replaces only the invalid choices, and drops unknown keys", () => {
  const stored = { tap: "https://example.com", decks: "false", week: 0, wide: "week", extra: 1 };
  expect(parseWidgetOptions(stored)).toEqual({ ...WIDGET_OPTION_DEFAULTS, wide: "week" });
});

test("only app versions before the options ignore them", () => {
  expect(["0.4.0", "0.4.2"].map(ignoresWidgetOptions)).toEqual([true, true]);
  expect(["0.4.3", "0.5.0", "1.0.0", ""].map(ignoresWidgetOptions))
    .toEqual([false, false, false, false]);
});
