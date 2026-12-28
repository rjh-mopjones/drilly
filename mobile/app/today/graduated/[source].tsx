import { useCallback, useMemo, useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Stack, router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { AddDeckButton, candidateText, DeckRow, percent } from "../../../components/DeckRow";
import { makeDailyStyles } from "../../../components/dailyStyles";
import { PrimaryButton } from "../../../components/PrimaryButton";
import { ScreenHeader } from "../../../components/ScreenHeader";
import {
  addActive, FRESH_DAYS, graduate, GRADUATION_MASTERY, graduationStatus,
  type DeckPlan, type GraduationStatus,
} from "../../../lib/daily";
import { loadPlannedDeck } from "../../../lib/dailyDecks";
import { loadPlan, updatePlan } from "../../../lib/dailyStore";
import { statsFor, type DeckStats } from "../../../lib/drill";
import { useManifest } from "../../../lib/manifest";
import { useTheme, MONO_FONT, type Palette } from "../../../lib/theme";
import { useDrillDecks } from "../../../lib/useDrillDecks";

const SUGGESTED = 3;

const RULES: { rule: keyof GraduationStatus["rules"]; text: string }[] = [
  { rule: "allSeen", text: "Every card seen" },
  { rule: "noHard", text: "No card still marked hard" },
  { rule: "mastery", text: `Mastery at ${GRADUATION_MASTERY * 100}% or more` },
  { rule: "fresh", text: `Every label is at most ${FRESH_DAYS} days old` },
];

const backToToday = () => router.dismissTo("/today" as never);

interface ReadyDeck {
  title: string;
  stats: DeckStats;
  rules: GraduationStatus["rules"];
  plan: DeckPlan;
}

/**
 * Offers to graduate a deck that passes every rule. Nothing changes until a
 * replacement is chosen, so leaving this screen keeps the deck active.
 */
export default function Graduation() {
  const palette = useTheme();
  const daily = useMemo(() => makeDailyStyles(palette), [palette]);
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const { source: sourceId = "" } = useLocalSearchParams<{ source: string }>();
  const { sources, ready } = useManifest();
  const { decks, stats: allStats } = useDrillDecks();
  const [deck, setDeck] = useState<ReadyDeck | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!ready) return;
      let cancelled = false;
      (async () => {
        const [plan, planned] = await Promise.all([
          loadPlan(),
          loadPlannedDeck(sourceId, sources),
        ]);
        if (cancelled) return;
        if (!planned.deck || !plan.active.includes(sourceId)) return backToToday();
        const { cards, recs } = planned.deck;
        const status = graduationStatus(cards.length, recs, Date.now());
        if (!status.graduated) return backToToday();
        setDeck({
          title: sources.find((s) => s.id === sourceId)?.title ?? sourceId,
          stats: statsFor(cards, recs),
          rules: status.rules,
          plan,
        });
      })();
      return () => { cancelled = true; };
    }, [sourceId, sources, ready]),
  );

  if (!deck) return <View style={daily.root} />;

  const { title, stats, rules, plan } = deck;
  const suggested = decks
    .filter((d) => allStats[d.id] && !plan.active.includes(d.id) && !plan.graduated.includes(d.id))
    .slice(0, SUGGESTED);

  const replaceWith = async (nextId: string) => {
    const now = Date.now();
    await updatePlan((p) => addActive(graduate(p, sourceId, now), nextId, now));
    backToToday();
  };
  const browse = async () => {
    await updatePlan((p) => graduate(p, sourceId, Date.now()));
    router.replace("/today/decks" as never);
  };

  return (
    <View style={daily.root}>
      <Stack.Screen options={{ title: "Ready to graduate" }} />
      <ScreenHeader title="Graduation" onBack={backToToday} backLabel="Back to Today" />
      <ScrollView contentContainerStyle={daily.body}>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Text style={styles.badgeTick}>✓</Text>
          </View>
          <Text style={styles.eyebrow}>Ready to graduate</Text>
          <Text style={styles.title} role="heading">{title}</Text>
          <Text style={daily.hint}>{stats.total} cards</Text>
        </View>

        <View style={styles.tiles}>
          <Tile value={percent(stats.mastery)} label="mastery" styles={styles} />
          <Tile value={String(stats.hard)} label="hard left" styles={styles} />
          <Tile value={String(stats.easy)} label="easy" styles={styles} />
        </View>

        <View style={[daily.panel, styles.rules]}>
          {RULES.map(({ rule, text }) => (
            <View key={rule} style={styles.rule}>
              <Text style={styles.ruleTick}>{rules[rule] ? "✓" : "×"}</Text>
              <Text style={styles.ruleText}>{text}</Text>
            </View>
          ))}
        </View>

        <View style={daily.section}>
          <Text style={daily.sectionTitle} role="heading">Fill the open slot</Text>
          {suggested.map((d) => (
            <DeckRow key={d.id} title={d.title} meta={candidateText(allStats[d.id])}>
              <AddDeckButton title={d.title} onPress={() => replaceWith(d.id)} />
            </DeckRow>
          ))}
        </View>

        <View>
          <PrimaryButton label="Browse all decks" onPress={browse} />
          <Pressable onPress={backToToday} style={[daily.linkButton, styles.keep]} role="button">
            <Text style={daily.hint}>Keep drilling it instead</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

function Tile({
  value, label, styles,
}: { value: string; label: string; styles: ReturnType<typeof makeStyles> }) {
  return (
    <View style={styles.tile}>
      <Text style={styles.tileValue}>{value}</Text>
      <Text style={styles.tileLabel}>{label}</Text>
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    hero: { alignItems: "center", gap: 8, paddingTop: 8 },
    badge: {
      width: 64,
      height: 64,
      borderRadius: 32,
      borderWidth: 2,
      borderColor: p.drill,
      backgroundColor: `${p.drill}1a`,
      alignItems: "center",
      justifyContent: "center",
    },
    badgeTick: { color: p.drill, fontSize: 30, fontWeight: "700" },
    eyebrow: {
      color: p.drill,
      fontSize: 13,
      fontWeight: "600",
      letterSpacing: 0.8,
      textTransform: "uppercase",
    },
    title: { color: p.textStrong, fontSize: 28, fontWeight: "700", textAlign: "center" },
    tiles: { flexDirection: "row", gap: 8 },
    tile: {
      flex: 1,
      alignItems: "center",
      gap: 4,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 12,
      backgroundColor: p.surface,
    },
    tileValue: { color: p.textStrong, fontSize: 22, fontWeight: "700", fontFamily: MONO_FONT },
    tileLabel: { color: p.textMuted, fontSize: 12 },
    rules: { gap: 9 },
    rule: { flexDirection: "row", alignItems: "center", gap: 10 },
    ruleTick: { color: p.accent, fontSize: 15, fontWeight: "700" },
    ruleText: { flex: 1, color: p.text, fontSize: 14 },
    keep: { marginTop: 6 },
  });
}
