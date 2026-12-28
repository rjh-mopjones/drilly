import { useMemo, type ReactNode } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { seenCount } from "../lib/deckStats";
import type { DeckStats } from "../lib/drill";
import { useTheme, type Palette } from "../lib/theme";

/** Progress of a deck being drilled. */
export const progressText = (st: DeckStats) =>
  `${st.unseen} new · ${st.hard} hard · ${st.total} cards`;

/** What to know about a deck before adding it. */
export const candidateText = (st: DeckStats) =>
  `${st.total} cards · ${seenCount(st) ? `${st.hard} hard so far` : "not started"}`;

/** Rounded down, so 80% is never shown for a deck still short of the 80% rule. */
export const percent = (mastery: number) => `${Math.floor(mastery * 100 + 1e-9)}%`;

/** A deck's name and one line about it, with whatever can be done to it. */
export function DeckRow({
  title,
  meta,
  highlighted = false,
  children,
}: {
  title: string;
  meta: string;
  highlighted?: boolean;
  children?: ReactNode;
}) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  return (
    <View style={[styles.row, highlighted && styles.highlighted]}>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>{meta}</Text>
      </View>
      {children}
    </View>
  );
}

export function AddDeckButton({
  title,
  label = "Add",
  full = false,
  onPress,
}: {
  title: string;
  label?: string;
  /** No slot is free. */
  full?: boolean;
  onPress: () => void;
}) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  return (
    <Pressable
      onPress={onPress}
      disabled={full}
      role="button"
      accessibilityLabel={full ? `Slots full, cannot add ${title}` : `${label} ${title}`}
      style={({ pressed }) => [
        styles.add,
        full && styles.addFull,
        pressed && styles.addPressed,
      ]}
    >
      <Text style={[styles.addLabel, full && styles.addLabelFull]}>
        {full ? "Slots full" : label}
      </Text>
    </Pressable>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      minHeight: 62,
      paddingVertical: 8,
      paddingLeft: 14,
      paddingRight: 8,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 12,
      backgroundColor: p.surface,
    },
    highlighted: { borderColor: `${p.drill}66` },
    text: { flex: 1, gap: 3 },
    title: { color: p.textStrong, fontSize: 15, fontWeight: "600" },
    meta: { color: p.textMuted, fontSize: 12 },
    add: {
      height: 44,
      paddingHorizontal: 16,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: p.accent,
      borderRadius: 10,
    },
    addFull: { borderColor: p.border },
    addPressed: { backgroundColor: p.surfacePressed },
    addLabel: { color: p.accent, fontSize: 14, fontWeight: "600" },
    addLabelFull: { color: p.textMuted, fontSize: 13 },
  });
}
