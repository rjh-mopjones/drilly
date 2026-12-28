import { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { FREEZES_PER_WEEK, type DayView } from "../lib/daily";
import { useTheme, MONO_FONT, type Palette } from "../lib/theme";

function weekday(day: string, style: "short" | "long"): string {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date).toLocaleDateString("en-GB", { weekday: style });
}

/** The last seven days, today last. */
export function WeekStrip({ week }: { week: DayView[] }) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const today = week[week.length - 1].day;
  const frozen = week.filter((d) => d.status === "frozen");

  return (
    <View style={styles.root}>
      <View style={styles.days}>
        {week.map((d) => (
          <View
            key={d.day}
            style={styles.day}
            role="img"
            accessibilityLabel={`${weekday(d.day, "long")}: ${d.status}, ${d.count} cards`}
          >
            <Text style={styles.dayName}>
              {d.day === today ? "Today" : weekday(d.day, "short")}
            </Text>
            <View style={[styles.dot, styles[d.status]]}>
              {d.status === "frozen" && <Text style={[styles.mark, styles.frozenMark]}>F</Text>}
              {d.status === "today" && <Text style={[styles.mark, styles.todayMark]}>{d.count}</Text>}
            </View>
          </View>
        ))}
      </View>
      {frozen.length > 0 && (
        <Text style={styles.caption}>
          F = freeze used on {frozen.map((d) => weekday(d.day, "long")).join(" and ")}.{" "}
          {FREEZES_PER_WEEK} freeze a week, resets Monday.
        </Text>
      )}
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    root: { gap: 8 },
    days: { flexDirection: "row" },
    day: { flex: 1, alignItems: "center", gap: 6 },
    dayName: { color: p.textMuted, fontSize: 11 },
    dot: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 2,
      alignItems: "center",
      justifyContent: "center",
    },
    done: { backgroundColor: p.drill, borderColor: p.drill },
    frozen: { backgroundColor: `${p.accent}22`, borderColor: p.accent },
    missed: { borderColor: p.border },
    today: { borderColor: p.drill, borderStyle: "dashed" },
    mark: { fontSize: 11, fontWeight: "700", fontFamily: MONO_FONT },
    frozenMark: { color: p.accent },
    todayMark: { color: p.textStrong },
    caption: { color: p.textMuted, fontSize: 12 },
  });
}
