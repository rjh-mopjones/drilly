import { useCallback, useMemo, useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Stack, router, useFocusEffect } from "expo-router";
import {
  AddDeckButton, candidateText, DeckRow, percent, progressText,
} from "../../components/DeckRow";
import { makeDailyStyles } from "../../components/dailyStyles";
import { ScreenHeader } from "../../components/ScreenHeader";
import {
  addActive, DAILY_QUOTA, MAX_ACTIVE, removeActive, REVIEW_SHARE, type DeckPlan,
} from "../../lib/daily";
import { loadPlan, updatePlan } from "../../lib/dailyStore";
import { useManifest } from "../../lib/manifest";
import { useSettings, useUpdateSettings } from "../../lib/settings";
import { useTheme, MONO_FONT, type Palette } from "../../lib/theme";
import { useDeckTitles } from "../../lib/useDeckTitles";
import { useDrillDecks } from "../../lib/useDrillDecks";
import { useMergeCount } from "../../lib/useMergeCount";

/** Suggestions shown before "Show all", so the sections below stay in reach. */
const SUGGESTED = 5;

/** Choose which decks the daily cards come from. */
export default function DeckPicker() {
  const palette = useTheme();
  const daily = useMemo(() => makeDailyStyles(palette), [palette]);
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const { ready } = useManifest();
  const { decks, stats } = useDrillDecks();
  const { keepGraduatedWarm } = useSettings();
  const updateSettings = useUpdateSettings();
  const [plan, setPlan] = useState<DeckPlan | null>(null);
  const titleOf = useDeckTitles(plan);
  const merges = useMergeCount();
  const [showAll, setShowAll] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      loadPlan().then((stored) => { if (!cancelled) setPlan(stored); });
      return () => { cancelled = true; };
    }, [merges]),
  );

  if (!plan) return <View style={daily.root} />;

  const change = async (edit: (p: DeckPlan) => DeckPlan) => setPlan(await updatePlan(edit));

  const missingText = (id: string) =>
    ready && !decks.some((d) => d.id === id) ? "Unavailable offline" : "Loading…";

  const candidates = decks.filter(
    (d) => stats[d.id] && !plan.active.includes(d.id) && !plan.graduated.includes(d.id),
  );
  const shown = showAll ? candidates : candidates.slice(0, SUGGESTED);
  const full = plan.active.length >= MAX_ACTIVE;

  return (
    <View style={daily.root}>
      <Stack.Screen options={{ title: "Active decks" }} />
      <ScreenHeader
        title="Active decks"
        subtitle={`${plan.active.length} of ${MAX_ACTIVE} slots used. Daily cards come from these.`}
        onBack={() => router.dismissTo("/today" as never)}
        backLabel="Back to Today"
      />
      <ScrollView contentContainerStyle={daily.body}>
        {plan.active.length > 0 && (
          <View style={daily.section}>
            {plan.active.map((id) => (
              <DeckRow
                key={id}
                title={titleOf(id)}
                meta={stats[id] ? progressText(stats[id]) : missingText(id)}
                highlighted
              >
                {stats[id] && <Text style={styles.percent}>{percent(stats[id].mastery)}</Text>}
                <Pressable
                  onPress={() => change((p) => removeActive(p, id, Date.now()))}
                  style={styles.remove}
                  role="button"
                  accessibilityLabel={`Remove ${titleOf(id)}`}
                >
                  <Text style={styles.removeGlyph}>×</Text>
                </Pressable>
              </DeckRow>
            ))}
          </View>
        )}

        <View style={daily.section}>
          <Text style={daily.sectionTitle} role="heading">Suggested next · weakest first</Text>
          {shown.map((d) => (
            <DeckRow key={d.id} title={d.title} meta={candidateText(stats[d.id])}>
              <AddDeckButton
                title={d.title}
                full={full}
                onPress={() => change((p) => addActive(p, d.id, Date.now()))}
              />
            </DeckRow>
          ))}
          {candidates.length > SUGGESTED && (
            <Pressable
              onPress={() => setShowAll(!showAll)}
              style={daily.linkButton}
              role="button"
            >
              <Text style={daily.link}>
                {showAll ? "Show fewer" : `Show all ${candidates.length} decks`}
              </Text>
            </Pressable>
          )}
        </View>

        {plan.graduated.length > 0 && (
          <View style={daily.section}>
            <Text style={daily.sectionTitle} role="heading">Graduated</Text>
            {plan.graduated.map((id) => (
              <DeckRow
                key={id}
                title={titleOf(id)}
                meta={stats[id] ? `${stats[id].total} cards` : missingText(id)}
              >
                {stats[id] && <Text style={styles.percent}>{percent(stats[id].mastery)}</Text>}
                <AddDeckButton
                  title={titleOf(id)}
                  label="Drill again"
                  full={full}
                  onPress={() => change((p) => addActive(p, id, Date.now()))}
                />
              </DeckRow>
            ))}
          </View>
        )}

        <Pressable
          onPress={() => updateSettings({ keepGraduatedWarm: !keepGraduatedWarm })}
          role="switch"
          aria-checked={keepGraduatedWarm}
          accessibilityLabel="Keep graduated decks warm"
          style={[daily.panel, styles.warm]}
        >
          <View style={styles.warmText}>
            <Text style={styles.warmTitle}>Keep graduated decks warm</Text>
            <Text style={styles.warmHint}>
              {DAILY_QUOTA * REVIEW_SHARE} of the {DAILY_QUOTA} daily cards come from decks
              you finished.
            </Text>
          </View>
          <View style={[styles.track, keepGraduatedWarm && styles.trackOn]}>
            <View style={styles.thumb} />
          </View>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    percent: { color: p.text, fontSize: 13, fontFamily: MONO_FONT },
    remove: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
    removeGlyph: { color: p.textMuted, fontSize: 24, lineHeight: 26 },
    warm: { flexDirection: "row", alignItems: "center", gap: 12 },
    warmText: { flex: 1, gap: 3 },
    warmTitle: { color: p.textStrong, fontSize: 15, fontWeight: "600" },
    warmHint: { color: p.textMuted, fontSize: 12, lineHeight: 17 },
    track: {
      width: 44,
      height: 26,
      padding: 3,
      borderRadius: 13,
      alignItems: "flex-start",
      backgroundColor: p.border,
    },
    trackOn: { alignItems: "flex-end", backgroundColor: p.drill },
    thumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: p.bg },
  });
}
