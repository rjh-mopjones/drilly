import { useEffect, useMemo, useState, type ReactNode } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { loadWidgetOptions, updateWidgetOptions } from "../lib/dailyStore";
import { useTheme, type Palette } from "../lib/theme";
import { widgetOptionsNote, type WidgetOptions } from "../lib/widgetOptions";
import { Segmented } from "./Segmented";

/** One choice in Settings for the two outline options the widget is sent. */
type Outline = "always" | "owed" | "never";

/** Settings → Widget, inside an app that has the widget. */
export function WidgetSection({ version }: { version: string }) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const [options, setOptions] = useState<WidgetOptions | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadWidgetOptions().then((stored) => { if (!cancelled) setOptions(stored); });
    return () => { cancelled = true; };
  }, []);

  if (!options) return null;

  const note = widgetOptionsNote(version);

  const change = (patch: Partial<WidgetOptions>) => {
    setOptions({ ...options, ...patch });
    updateWidgetOptions(patch);
  };

  const toggle = (key: "decks" | "week" | "message", label: string) => (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Switch
        value={options[key]}
        onValueChange={(on) => change({ [key]: on })}
        accessibilityLabel={label}
        trackColor={{ false: palette.border, true: palette.accent }}
        thumbColor={palette.surface}
      />
    </View>
  );

  return (
    <View style={styles.root}>
      {note && <Text style={styles.hint}>{note}</Text>}
      <Choice label="Tap opens" styles={styles}>
        <Segmented<WidgetOptions["tap"]>
          value={options.tap}
          options={[
            { value: "today", label: "Today" },
            { value: "session", label: "Daily drill" },
            { value: "home", label: "Library" },
          ]}
          onChange={(tap) => change({ tap })}
          palette={palette}
        />
      </Choice>
      {toggle("decks", "Show decks")}
      {toggle("week", "Show last seven days")}
      <Choice label="At 4x2 show" styles={styles}>
        <Segmented<WidgetOptions["wide"]>
          value={options.wide}
          options={[
            { value: "decks", label: "Decks and days" },
            { value: "week", label: "Days only" },
          ]}
          onChange={(wide) => change({ wide })}
          palette={palette}
          // With one of them off, the other shows.
          disabled={!options.decks || !options.week}
        />
      </Choice>
      {toggle("message", "Show message")}
      <Choice label="Colour" styles={styles}>
        <Segmented<WidgetOptions["colour"]>
          value={options.colour}
          options={[
            { value: "accents", label: "Accents" },
            { value: "classic", label: "Classic" },
            { value: "loud", label: "Loud until done" },
            { value: "reward", label: "Reward when done" },
            { value: "solid", label: "Solid" },
          ]}
          onChange={(colour) => change({ colour })}
          palette={palette}
          stacked
        />
      </Choice>
      <Choice label="Outline" styles={styles}>
        <Segmented<Outline>
          value={!options.outline ? "never" : options.outlineDone ? "always" : "owed"}
          options={[
            { value: "always", label: "Always" },
            { value: "owed", label: "Until done" },
            { value: "never", label: "Never" },
          ]}
          onChange={(when) => change({ outline: when !== "never", outlineDone: when === "always" })}
          palette={palette}
          // Only Accents has a line to take away.
          disabled={options.colour !== "accents"}
        />
      </Choice>
    </View>
  );
}

function Choice({
  label,
  styles,
  children,
}: {
  label: string;
  styles: ReturnType<typeof makeStyles>;
  children: ReactNode;
}) {
  return (
    <View style={styles.choice}>
      <Text style={styles.rowLabel}>{label}</Text>
      {children}
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    root: { gap: 16 },
    choice: { gap: 8 },
    row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
    rowLabel: { color: p.textStrong, fontSize: 15, flexShrink: 1 },
    hint: { color: p.textMuted, fontSize: 12, lineHeight: 16 },
  });
}
