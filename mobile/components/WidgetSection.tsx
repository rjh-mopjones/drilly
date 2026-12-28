import { useEffect, useMemo, useState, type ReactNode } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { loadWidgetOptions, updateWidgetOptions } from "../lib/dailyStore";
import { useTheme, type Palette } from "../lib/theme";
import {
  ignoresWidgetOptions, WIDGET_OPTIONS_SINCE, type WidgetOptions,
} from "../lib/widgetOptions";
import { Segmented } from "./Segmented";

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
      {ignoresWidgetOptions(version) && (
        <Text style={styles.hint}>
          Your app is version {version}. These take effect from {WIDGET_OPTIONS_SINCE}.
        </Text>
      )}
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
            { value: "decks", label: "Decks" },
            { value: "week", label: "Last seven days" },
          ]}
          onChange={(wide) => change({ wide })}
          palette={palette}
          // With one of them off, the other shows.
          disabled={!options.decks || !options.week}
        />
      </Choice>
      {toggle("message", "Show message")}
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
