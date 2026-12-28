import { useMemo } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
  useWindowDimensions,
} from "react-native";
import { Stack, router } from "expo-router";
import { LabelBar } from "../../components/LabelBar";
import { TodayCard } from "../../components/TodayCard";
import { seenCount, statsFromRecords } from "../../lib/deckStats";
import { useDrillDecks } from "../../lib/useDrillDecks";
import { useTheme, EASY, HARD, MEDIUM, MONO_FONT, type Palette } from "../../lib/theme";

/** Drill deck list — every drillable source, weakest known first. */
export default function DrillIndex() {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const { decks, stats } = useDrillDecks();
  const { width } = useWindowDimensions();
  // The desktop sidebar carries its own settings icon, so a second one in this
  // header is a duplicate. Same width check as app/settings.tsx.
  const isDesktop = Platform.OS === "web" && width >= 900;

  const totalCards = decks.reduce((n, s) => n + (s.drillCards ?? 0), 0);

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: "Drill" }} />
      <View style={styles.header}>
        <Pressable
          onPress={() => router.push("/")}
          style={styles.back}
          accessibilityLabel="Back to library"
        >
          <Text style={styles.backGlyph}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Drill</Text>
        {!isDesktop && (
          <Pressable
            onPress={() => router.push("/settings")}
            style={styles.icon}
            accessibilityLabel="Settings"
          >
            <Text style={styles.iconGlyph}>⚙</Text>
          </Pressable>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <TodayCard style={styles.today} />
        <Text style={styles.meta}>
          {decks.length} decks · {totalCards.toLocaleString()} cards
        </Text>

        {decks.map((s) => {
          const total = s.drillCards ?? 0;
          const st = stats[s.id] ?? statsFromRecords(total, {});
          return (
            <Pressable
              key={s.id}
              onPress={() => router.push(`/drill/${s.id}` as never)}
              style={({ pressed }) => [styles.deck, pressed && styles.deckPressed]}
            >
              <View style={styles.deckTop}>
                <Text style={styles.deckName}>{s.title}</Text>
                <Text style={styles.deckCount}>{total}</Text>
              </View>
              <LabelBar stats={st} style={styles.stack} />
              <Text style={styles.legend}>
                {seenCount(st) > 0
                  ? `${st.hard} hard · ${st.medium} medium · ${st.easy} easy` +
                    (st.unseen ? ` · ${st.unseen} new` : "")
                  : `${total} not yet seen`}
              </Text>
            </Pressable>
          );
        })}

        <View style={styles.key}>
          <Key color={HARD} label="hard" styles={styles} />
          <Key color={MEDIUM} label="medium" styles={styles} />
          <Key color={EASY} label="easy" styles={styles} />
          <Key color={palette.border} label="not seen" styles={styles} />
        </View>
      </ScrollView>
    </View>
  );
}

function Key({
  color,
  label,
  styles,
}: {
  color: string;
  label: string;
  styles: ReturnType<typeof makeStyles>;
}) {
  return (
    <View style={styles.keyItem}>
      <View style={[styles.sw, { backgroundColor: color }]} />
      <Text style={styles.keyText}>{label}</Text>
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: p.bg },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingHorizontal: 12,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: p.border,
      backgroundColor: p.surface,
    },
    back: { paddingHorizontal: 6, paddingVertical: 2 },
    backGlyph: { color: p.textMuted, fontSize: 22, lineHeight: 24 },
    title: { flex: 1, color: p.textStrong, fontSize: 16, fontWeight: "700" },
    icon: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
    iconGlyph: { color: p.textMuted, fontSize: 18 },
    // Keep the column readable on desktop; the sidebar layout gives this
    // screen the full remaining width, which is far too wide for a card.
    body: {
      padding: 16,
      paddingBottom: 48,
      width: "100%",
      maxWidth: 720,
      alignSelf: "center",
    },
    today: { marginBottom: 16 },
    meta: {
      color: p.textMuted,
      fontSize: 12,
      fontFamily: MONO_FONT,
      marginBottom: 14,
    },
    deck: { padding: 11, borderRadius: 10, marginBottom: 2 },
    deckPressed: { backgroundColor: p.surfacePressed },
    deckTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: 12 },
    deckName: { color: p.textStrong, fontSize: 15, fontWeight: "600", flexShrink: 1 },
    deckCount: { color: p.textMuted, fontSize: 12, fontFamily: MONO_FONT },
    stack: { marginTop: 8, marginBottom: 6 },
    legend: { color: p.textMuted, fontSize: 11, fontFamily: MONO_FONT },
    key: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 14,
      marginTop: 18,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: p.border,
    },
    keyItem: { flexDirection: "row", alignItems: "center", gap: 6 },
    sw: { width: 9, height: 9, borderRadius: 2 },
    keyText: { color: p.textMuted, fontSize: 11.5 },
  });
}
