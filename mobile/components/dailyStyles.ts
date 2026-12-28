import { StyleSheet } from "react-native";
import type { Palette } from "../lib/theme";

/** Styles every daily drill screen uses. */
export function makeDailyStyles(p: Palette) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: p.bg },
    // The same readable column as the drill screens.
    body: {
      padding: 16,
      paddingBottom: 32,
      gap: 16,
      width: "100%",
      maxWidth: 720,
      alignSelf: "center",
    },
    section: { gap: 8 },
    sectionTitle: {
      color: p.textMuted,
      fontSize: 13,
      fontWeight: "600",
      letterSpacing: 0.8,
      textTransform: "uppercase",
    },
    panel: {
      padding: 14,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 12,
      backgroundColor: p.surface,
    },
    hint: { color: p.textMuted, fontSize: 13, lineHeight: 19 },
    linkButton: { minHeight: 44, alignItems: "center", justifyContent: "center" },
    link: { color: p.accent, fontSize: 14 },
  });
}
