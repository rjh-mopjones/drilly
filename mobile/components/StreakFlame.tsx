import { useMemo } from "react";
import { Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { DAILY_QUOTA, streakFor } from "../lib/daily";
import { useDayLog } from "../lib/useDayLog";
import { useTheme, MONO_FONT, type Palette } from "../lib/theme";
import { FlameIcon } from "./FlameIcon";

/** The streak in the library header: lit once today's cards are done. Opens /today. */
export function StreakFlame() {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const day = useDayLog();
  const { current, todayCount } = streakFor(day?.log ?? {}, day?.now ?? Date.now());
  const lit = todayCount >= DAILY_QUOTA;
  const colour = lit ? palette.drill : palette.textMuted;

  return (
    <Pressable
      onPress={() => router.push("/today" as never)}
      role="link"
      accessibilityLabel={`${current} day streak, ${lit ? "done for today" : `${todayCount} of ${DAILY_QUOTA} cards today`}. Open today`}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <FlameIcon size={24} color={colour} lit={lit} />
      <Text style={[styles.count, { color: colour }]}>{current}</Text>
    </Pressable>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    button: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      minHeight: 44,
      paddingHorizontal: 8,
      borderRadius: 22,
    },
    pressed: { backgroundColor: p.surfacePressed },
    count: { fontSize: 17, fontWeight: "700", fontFamily: MONO_FONT },
  });
}
