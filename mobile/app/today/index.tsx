import { useCallback, useMemo, useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Stack, router, useFocusEffect } from "expo-router";
import { percent, progressText } from "../../components/DeckRow";
import { makeDailyStyles } from "../../components/dailyStyles";
import { FlameIcon } from "../../components/FlameIcon";
import { LabelBar } from "../../components/LabelBar";
import { PrimaryButton } from "../../components/PrimaryButton";
import { ProgressRing } from "../../components/ProgressRing";
import { ScreenHeader } from "../../components/ScreenHeader";
import { WeekStrip } from "../../components/WeekStrip";
import {
  buildDailyQueue, DAILY_QUOTA, graduationStatus, sessionSize, streakFor, weekView,
  type DeckPlan, type Streak,
} from "../../lib/daily";
import { loadedDecks, loadPlannedDecks, type PlannedDecks } from "../../lib/dailyDecks";
import { loadPlan } from "../../lib/dailyStore";
import { statsFor } from "../../lib/drill";
import { useManifest } from "../../lib/manifest";
import { useSettings, useSettingsReady } from "../../lib/settings";
import { useTheme, MONO_FONT, type Palette } from "../../lib/theme";
import { useDayLog } from "../../lib/useDayLog";
import { useDeckTitles } from "../../lib/useDeckTitles";
import { useMergeCount } from "../../lib/useMergeCount";

/** The daily drill: the streak, what is still owed, and the decks it comes from. */
export default function Today() {
  const palette = useTheme();
  const daily = useMemo(() => makeDailyStyles(palette), [palette]);
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const { sources, ready } = useManifest();
  const settingsReady = useSettingsReady();
  const { keepGraduatedWarm } = useSettings();
  const day = useDayLog();
  const [plan, setPlan] = useState<DeckPlan | null>(null);
  const [decks, setDecks] = useState<PlannedDecks | null>(null);
  const titleOf = useDeckTitles(plan);
  const merges = useMergeCount();

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        const stored = await loadPlan();
        if (cancelled) return;
        setPlan(stored);
        // Until the manifest is ready a private deck is indistinguishable from
        // one that is unavailable.
        if (!ready || !settingsReady) return;
        const loaded = await loadPlannedDecks(stored, sources, keepGraduatedWarm);
        if (!cancelled) setDecks(loaded);
      })();
      return () => { cancelled = true; };
    }, [sources, ready, settingsReady, keepGraduatedWarm, merges]),
  );

  /** How many cards a session started now would hold; null while loading. */
  const available = useMemo(() => {
    if (!day || !decks) return null;
    return buildDailyQueue({
      active: loadedDecks(decks.active),
      graduated: loadedDecks(decks.graduated),
      size: sessionSize(streakFor(day.log, day.now).todayCount),
      trickle: keepGraduatedWarm,
      now: day.now,
      rng: Math.random,
    }).length;
  }, [day, decks, keepGraduatedWarm]);

  if (!day || !plan) return <View style={daily.root} />;

  const streak = streakFor(day.log, day.now);

  return (
    <View style={daily.root}>
      <Stack.Screen options={{ title: "Today" }} />
      <ScreenHeader
        title="Today"
        subtitle={new Date(day.now).toLocaleDateString("en-GB", {
          weekday: "short", day: "numeric", month: "short",
        })}
        onBack={() => router.push("/")}
        backLabel="Back to library"
      >
        <Pressable
          onPress={() => router.push("/today/stats" as never)}
          style={styles.streak}
          role="link"
          accessibilityLabel={`${streak.current} day streak. Open stats`}
        >
          <FlameIcon size={18} color={palette.drill} />
          <Text style={styles.streakN}>{streak.current}</Text>
          <Text style={styles.streakLabel}>day streak</Text>
          <Text style={styles.streakMore}>›</Text>
        </Pressable>
      </ScreenHeader>

      <ScrollView contentContainerStyle={daily.body}>
        <WeekStrip week={weekView(day.log, day.now)} />

        <View style={[daily.panel, styles.progress]}>
          <ProgressRing count={streak.todayCount} total={DAILY_QUOTA} />
          <Text style={styles.owed}>{owedText(streak)}</Text>
        </View>

        {plan.active.length === 0 ? (
          <View style={[daily.panel, styles.empty]}>
            <Text style={styles.deckName}>No active decks</Text>
            <Text style={daily.hint}>
              Pick up to four decks. Your {DAILY_QUOTA} cards a day are drawn from them.
            </Text>
            <PrimaryButton label="Pick decks" onPress={openPicker} />
          </View>
        ) : (
          <>
            <View style={styles.decks}>
              <View style={styles.decksHead}>
                <Text style={daily.sectionTitle} role="heading">Active decks</Text>
                <Pressable
                  onPress={openPicker}
                  style={[daily.linkButton, styles.change]}
                  role="link"
                  accessibilityLabel="Change active decks"
                >
                  <Text style={daily.link}>Change</Text>
                </Pressable>
              </View>
              {plan.active.map((id) => (
                <ActiveDeck
                  key={id}
                  title={titleOf(id)}
                  planned={decks?.active.find((d) => d.sourceId === id)}
                  now={day.now}
                  styles={styles}
                />
              ))}
            </View>

            <View style={styles.action}>
              {available === 0 && (
                <Text style={[daily.hint, styles.centred]}>
                  {decks?.active.some((d) => d.deck)
                    ? "Every card in these decks is graded for today. Change your decks to keep going."
                    : "None of your active decks can be loaded right now."}
                </Text>
              )}
              <PrimaryButton
                label={drillLabel(streak, available)}
                onPress={() => router.push("/today/session" as never)}
                disabled={!available}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const openPicker = () => router.push("/today/decks" as never);

function owedText({ current, todayCount, todayDone }: Streak): string {
  if (todayDone) return "Done for today";
  const owed = DAILY_QUOTA - todayCount;
  return `${owed} ${owed === 1 ? "card" : "cards"} to ${current ? "keep the" : "start a"} streak`;
}

function drillLabel({ todayCount, todayDone }: Streak, available: number | null): string {
  if (todayDone) return available ? `Drill ${available} more` : "Drill more";
  return todayCount ? "Continue drill" : "Start drill";
}

function ActiveDeck({
  title,
  planned,
  now,
  styles,
}: {
  title: string;
  /** Undefined while the cards are loading. */
  planned: PlannedDecks["active"][number] | undefined;
  now: number;
  styles: ReturnType<typeof makeStyles>;
}) {
  const deck = planned?.deck;
  if (!deck) {
    return (
      <View style={styles.deck}>
        <Text style={styles.deckName}>{title}</Text>
        <Text style={styles.deckMeta}>{planned ? "Unavailable offline" : "Loading…"}</Text>
      </View>
    );
  }

  const stats = statsFor(deck.cards, deck.recs);
  const { graduated } = graduationStatus(deck.cards.length, deck.recs, now);
  return (
    <View style={styles.deck}>
      <View style={styles.deckTop}>
        <Text style={styles.deckName}>{title}</Text>
        <Text style={styles.deckPercent}>{percent(stats.mastery)}</Text>
      </View>
      <LabelBar stats={stats} />
      <Text style={styles.deckMeta}>{progressText(stats)}</Text>
      {graduated && (
        <Pressable
          onPress={() => router.push(`/today/graduated/${deck.sourceId}` as never)}
          role="link"
          accessibilityLabel={`${title} is ready to graduate`}
          style={({ pressed }) => [styles.graduate, pressed && styles.graduatePressed]}
        >
          <Text style={styles.graduateLabel}>Ready to graduate</Text>
          <Text style={styles.graduateLabel}>›</Text>
        </Pressable>
      )}
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    streak: {
      flexDirection: "row",
      alignItems: "center",
      gap: 7,
      paddingHorizontal: 13,
      paddingVertical: 7,
      borderWidth: 1,
      borderColor: `${p.drill}66`,
      borderRadius: 999,
      backgroundColor: `${p.drill}1a`,
    },
    streakN: { color: p.drill, fontSize: 18, fontWeight: "700", fontFamily: MONO_FONT },
    streakLabel: { color: p.text, fontSize: 13 },
    streakMore: { color: p.drill, fontSize: 16, lineHeight: 18 },
    progress: { flexDirection: "row", alignItems: "center", gap: 20, padding: 18, borderRadius: 16 },
    owed: { flex: 1, color: p.textStrong, fontSize: 16, fontWeight: "600", lineHeight: 22 },
    empty: { gap: 12, padding: 18 },
    decks: { gap: 10 },
    decksHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    change: { paddingHorizontal: 8, marginRight: -8 },
    deck: {
      gap: 7,
      paddingHorizontal: 14,
      paddingVertical: 11,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 12,
      backgroundColor: p.surface,
    },
    deckTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: 8 },
    deckName: { color: p.textStrong, fontSize: 15, fontWeight: "600", flexShrink: 1 },
    deckPercent: { color: p.text, fontSize: 13, fontFamily: MONO_FONT },
    deckMeta: { color: p.textMuted, fontSize: 12 },
    graduate: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      minHeight: 44,
      marginTop: 3,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: `${p.drill}66`,
      borderRadius: 10,
      backgroundColor: `${p.drill}1a`,
    },
    graduatePressed: { backgroundColor: p.surfacePressed },
    graduateLabel: { color: p.textStrong, fontSize: 14, fontWeight: "600" },
    action: { gap: 10 },
    centred: { textAlign: "center" },
  });
}
