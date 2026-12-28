import { View, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import type { DeckStats } from "../lib/drill";
import { useTheme, EASY, HARD, MEDIUM } from "../lib/theme";

/** A deck's cards as one bar: hard, medium, easy, then not seen. */
export function LabelBar({
  stats,
  style,
}: {
  stats: DeckStats;
  style?: StyleProp<ViewStyle>;
}) {
  const palette = useTheme();
  const segments = [
    { n: stats.hard, color: HARD },
    { n: stats.medium, color: MEDIUM },
    { n: stats.easy, color: EASY },
    { n: stats.unseen, color: palette.border },
  ];
  return (
    <View
      style={[styles.bar, { backgroundColor: palette.border }, style]}
      role="img"
      accessibilityLabel={`${stats.hard} hard, ${stats.medium} medium, ${stats.easy} easy, ${stats.unseen} not seen`}
    >
      {segments.map(
        ({ n, color }) =>
          n > 0 && <View key={color} style={{ flex: n, backgroundColor: color }} />,
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", height: 7, borderRadius: 4, overflow: "hidden" },
});
