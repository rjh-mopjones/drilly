import { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Stack, router } from "expo-router";
import { makeDailyStyles } from "../../components/dailyStyles";
import { DrillCard } from "../../components/DrillCard";
import { ScreenHeader } from "../../components/ScreenHeader";
import { syncIfUnsynced } from "../../lib/autoSync";
import {
  buildDailyQueue, DAILY_QUOTA, dayKey, sessionSize, type DayLog, type QueuedCard,
} from "../../lib/daily";
import { loadedDecks, loadPlannedDecks } from "../../lib/dailyDecks";
import { loadDayLog, loadPlan, saveGrade } from "../../lib/dailyStore";
import type { Label } from "../../lib/drill";
import { useManifest } from "../../lib/manifest";
import { useSettings, useSettingsReady } from "../../lib/settings";
import { useTheme, MONO_FONT, type Palette } from "../../lib/theme";

const backToToday = () => router.dismissTo("/today" as never);

const cardsToday = (log: DayLog) => log[dayKey(Date.now())] ?? 0;

/** A drill over the cards still owed today, mixed from every deck in the plan. */
export default function DailySession() {
  const palette = useTheme();
  const daily = useMemo(() => makeDailyStyles(palette), [palette]);
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const { sources, ready } = useManifest();
  const settingsReady = useSettingsReady();
  const { keepGraduatedWarm } = useSettings();
  const [queue, setQueue] = useState<QueuedCard[] | null>(null);
  const [i, setI] = useState(0);
  const [todayCount, setTodayCount] = useState(0);

  // Built once: a manifest refresh mid-session must not deal a new queue.
  useEffect(() => {
    if (queue || !ready || !settingsReady) return;
    let cancelled = false;
    (async () => {
      const [plan, log] = await Promise.all([loadPlan(), loadDayLog()]);
      const decks = await loadPlannedDecks(plan, sources, keepGraduatedWarm);
      if (cancelled) return;
      const count = cardsToday(log);
      const dealt = buildDailyQueue({
        active: loadedDecks(decks.active),
        graduated: loadedDecks(decks.graduated),
        size: sessionSize(count),
        trickle: keepGraduatedWarm,
        now: Date.now(),
        rng: Math.random,
      });
      // Today says why there is nothing to drill.
      if (!dealt.length) return backToToday();
      setTodayCount(count);
      setQueue(dealt);
    })();
    return () => { cancelled = true; };
  }, [queue, sources, ready, settingsReady, keepGraduatedWarm]);

  // However the session ends, leaving the screen syncs it.
  useEffect(() => () => { syncIfUnsynced(); }, []);

  const current = queue?.[i];
  const isLast = !!queue && i + 1 >= queue.length;

  const grade = useCallback(
    async (label: Label) => {
      if (!current) return;
      const saved = saveGrade(current.sourceId, current.card.key, label, Date.now());
      if (!isLast) setI(i + 1);
      setTodayCount(cardsToday(await saved));
      if (isLast) backToToday();
    },
    [current, isLast, i],
  );

  const progress = Math.min(todayCount / DAILY_QUOTA, 1);

  return (
    <View style={daily.root}>
      <Stack.Screen options={{ title: "Daily drill" }} />
      <ScreenHeader title="Daily drill" onBack={backToToday} backLabel="Back to Today">
        <Text
          style={styles.counter}
          accessibilityLabel={`${todayCount} of ${DAILY_QUOTA} cards done today`}
        >
          {todayCount}/{DAILY_QUOTA}
        </Text>
      </ScreenHeader>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={daily.body}>
        {current ? (
          <View>
            <DrillCard
              key={i}
              sourceId={current.sourceId}
              card={current.card}
              deckTitle={sources.find((s) => s.id === current.sourceId)?.title}
              onGrade={grade}
              onExit={backToToday}
            />
          </View>
        ) : (
          <Text style={daily.hint}>Loading…</Text>
        )}
      </ScrollView>
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    counter: { color: p.text, fontSize: 14, fontFamily: MONO_FONT },
    track: { height: 4, backgroundColor: p.border },
    fill: { height: 4, backgroundColor: p.drill },
  });
}
