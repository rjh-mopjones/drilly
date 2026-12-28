import { useMemo, type ReactNode } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTheme, type Palette } from "../lib/theme";

interface Props {
  title: string;
  subtitle?: string;
  onBack: () => void;
  backLabel: string;
  /** Right-hand side, e.g. a counter. */
  children?: ReactNode;
}

/** Header bar of the daily drill screens. */
export function ScreenHeader({ title, subtitle, onBack, backLabel, children }: Props) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  return (
    <View style={styles.header}>
      <Pressable onPress={onBack} style={styles.back} accessibilityLabel={backLabel}>
        <Text style={styles.backGlyph}>‹</Text>
      </Pressable>
      <View style={styles.titles}>
        <Text style={styles.title} numberOfLines={1} role="heading">{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {children}
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      minHeight: 60,
      paddingLeft: 4,
      paddingRight: 16,
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: p.border,
      backgroundColor: p.surface,
    },
    back: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
    backGlyph: { color: p.textMuted, fontSize: 26, lineHeight: 28 },
    titles: { flex: 1, gap: 2 },
    title: { color: p.textStrong, fontSize: 18, fontWeight: "700" },
    subtitle: { color: p.textMuted, fontSize: 12.5 },
  });
}
