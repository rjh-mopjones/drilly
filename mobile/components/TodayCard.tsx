import { useMemo } from "react";
import { Text, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { router } from "expo-router";
import { DAILY_QUOTA, streakFor } from "../lib/daily";
import { useDayLog } from "../lib/useDayLog";
import { useTheme, MONO_FONT, type Palette } from "../lib/theme";
import { FlameIcon } from "./FlameIcon";

/** Compact way into /today from the library and the deck list. */
export function TodayCard({ style }: { style?: StyleProp<ViewStyle> }) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const day = useDayLog();
  const { current, todayCount } = streakFor(day?.log ?? {}, day?.now ?? Date.now());

  return (
    <Pressable
      onPress={() => router.push("/today" as never)}
      role="link"
      accessibilityLabel={`Today: ${todayCount} of ${DAILY_QUOTA} cards, ${current} day streak`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
    >
      <Text style={styles.title}>Today</Text>
      <View style={styles.streak}>
        <FlameIcon size={16} color={palette.drill} />
        <Text style={styles.streakN}>{current}</Text>
      </View>
      <Text style={styles.count}>{todayCount}/{DAILY_QUOTA}</Text>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      minHeight: 52,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 12,
      backgroundColor: p.surface,
    },
    pressed: { backgroundColor: p.surfacePressed },
    title: { flex: 1, color: p.textStrong, fontSize: 15, fontWeight: "600" },
    streak: { flexDirection: "row", alignItems: "center", gap: 5 },
    streakN: { color: p.drill, fontSize: 15, fontWeight: "700", fontFamily: MONO_FONT },
    count: { color: p.text, fontSize: 13, fontFamily: MONO_FONT },
    arrow: { color: p.textMuted, fontSize: 18 },
  });
}
