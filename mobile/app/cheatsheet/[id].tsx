import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import SheetFrame from "../../components/SheetFrame";
import { useManifest, useSource } from "../../lib/manifest";
import { hasPrivateCheatSheet, loadPrivateCheatSheet } from "../../lib/privateContent";
import { useTheme, type Palette } from "../../lib/theme";

/**
 * The cheat sheet of a private source. A public sheet is a static page opened
 * in a new tab; a private one is fetched with the sync word and shown here.
 */
export default function CheatSheetScreen() {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const { id = "" } = useLocalSearchParams<{ id: string }>();
  const source = useSource(id);
  const { ready } = useManifest();
  const available = source ? hasPrivateCheatSheet(source) : false;

  const [html, setHtml] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!available) return;
    let cancelled = false;
    setHtml(null);
    setFailed(false);
    loadPrivateCheatSheet(id)
      .then((doc) => !cancelled && setHtml(doc))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [id, available]);

  const message = !available
    ? ready
      ? "No cheat sheet here."
      : ""
    : failed
      ? "Could not load the cheat sheet. Check your connection and sync word."
      : html === null
        ? "Loading…"
        : null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.replace(`/source/${id}` as never)}
          style={styles.backButton}
          accessibilityLabel="Back to topics"
        >
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {source ? `${source.title} cheat sheet` : "Cheat sheet"}
        </Text>
      </View>
      {message !== null || html === null ? (
        <View style={styles.center}>
          <Text style={styles.message}>{message}</Text>
        </View>
      ) : (
        <SheetFrame html={html} scheme={palette.scheme} title={`${source?.title ?? ""} cheat sheet`} />
      )}
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: p.bg },
    header: {
      flexDirection: "row",
      alignItems: "center",
      height: 56,
      paddingHorizontal: 12,
      borderBottomWidth: 1,
      borderBottomColor: p.border,
      backgroundColor: p.surface,
    },
    backButton: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
    backArrow: { color: p.accent, fontSize: 28, lineHeight: 28 },
    headerTitle: { flex: 1, marginLeft: 4, color: p.textStrong, fontSize: 17, fontWeight: "600" },
    center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
    message: { color: p.textMuted, fontSize: 14, textAlign: "center" },
  });
}
