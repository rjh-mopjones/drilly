import { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useSource } from "../../lib/manifest";
import { useSourceItems } from "../../lib/useSourceItems";
import { DrillCard } from "../../components/DrillCard";
import {
  cardsFor, filterCards, loadDeck, resetDeck, saveDeck, shuffle, statsFor,
  type Card, type DeckRecords, type Filter, type Label,
} from "../../lib/drill";
import { useTheme, EASY, HARD, MEDIUM, MONO_FONT, type Palette } from "../../lib/theme";

type Phase = "pick" | "card" | "done";

/** A drill session over one source: pick a label, then grade the cards. */
export default function DrillSession() {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);

  const params = useLocalSearchParams<{ source: string }>();
  const sourceId = params.source ?? "";
  const source = useSource(sourceId);
  const items = useSourceItems(source, true);

  const [recs, setRecs] = useState<DeckRecords>({});
  const [hydrated, setHydrated] = useState(false);
  const [phase, setPhase] = useState<Phase>("pick");
  const [queue, setQueue] = useState<Card[]>([]);
  const [i, setI] = useState(0);
  const [tally, setTally] = useState({ hard: 0, medium: 0, easy: 0 });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const r = await loadDeck(sourceId);
      if (cancelled) return;
      setRecs(r);
      setHydrated(true);
    })();
    return () => { cancelled = true; };
  }, [sourceId]);

  const cards = useMemo(() => (items ? cardsFor(items) : []), [items]);
  const stats = useMemo(() => statsFor(cards, recs), [cards, recs]);

  const start = useCallback(
    (f: Filter) => {
      const picked = shuffle(filterCards(cards, recs, f));
      if (!picked.length) return;
      setQueue(picked);
      setI(0);
      setTally({ hard: 0, medium: 0, easy: 0 });
      setPhase("card");
    },
    [cards, recs],
  );

  const backToPick = useCallback(() => setPhase("pick"), []);

  const grade = useCallback(
    (label: Label) => {
      const card = queue[i];
      if (!card) return;
      const next = { ...recs, [card.key]: { label, at: Date.now() } };
      setRecs(next);
      if (hydrated) saveDeck(sourceId, next);
      setTally((t) => ({ ...t, [label]: t[label] + 1 }));
      if (i + 1 >= queue.length) setPhase("done");
      else setI(i + 1);
    },
    [queue, i, recs, hydrated, sourceId],
  );

  if (!source) {
    return (
      <View style={styles.center}>
        <Text style={styles.dim}>Unknown source “{sourceId}”.</Text>
      </View>
    );
  }

  const header = (title: string, onBack: () => void) => (
    <View style={styles.header}>
      <Pressable onPress={onBack} style={styles.back} accessibilityLabel="Back">
        <Text style={styles.backGlyph}>‹</Text>
      </Pressable>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      {phase === "card" ? (
        <Text style={styles.counter}>{i + 1} of {queue.length}</Text>
      ) : (
        <Text style={styles.counter}>{stats.total}</Text>
      )}
    </View>
  );

  if (phase === "pick") {
    const rows: { f: Filter; label: string; n: number; color?: string }[] = [
      { f: "all", label: "Drill all", n: stats.total },
      { f: "hard", label: "Hard", n: stats.hard, color: HARD },
      { f: "medium", label: "Medium", n: stats.medium, color: MEDIUM },
      { f: "easy", label: "Easy", n: stats.easy, color: EASY },
      { f: "new", label: "Not yet seen", n: stats.unseen },
    ];
    return (
      <View style={styles.root}>
        <Stack.Screen options={{ title: source.title }} />
        {header(source.title, () => router.push("/drill" as never))}
        <ScrollView contentContainerStyle={styles.body}>
          {!items ? (
            <Text style={styles.dim}>Loading…</Text>
          ) : (
            <>
              <View style={styles.stack}>
                {stats.hard > 0 && <View style={{ flex: stats.hard, backgroundColor: HARD }} />}
                {stats.medium > 0 && <View style={{ flex: stats.medium, backgroundColor: MEDIUM }} />}
                {stats.easy > 0 && <View style={{ flex: stats.easy, backgroundColor: EASY }} />}
                {stats.unseen > 0 && <View style={{ flex: stats.unseen, backgroundColor: palette.border }} />}
              </View>
              <Text style={styles.legend}>
                {stats.hard} hard · {stats.medium} medium · {stats.easy} easy
                {stats.unseen ? ` · ${stats.unseen} new` : ""}
              </Text>

              {rows.map((r) => (
                <Pressable
                  key={r.f}
                  disabled={r.n === 0}
                  onPress={() => start(r.f)}
                  style={({ pressed }) => [
                    styles.btn,
                    r.f === "all" && styles.btnPrimary,
                    r.n === 0 && styles.btnDisabled,
                    pressed && r.n > 0 && styles.btnPressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.btnLabel,
                      r.color ? { color: r.color } : null,
                      r.f === "all" ? { color: palette.accent } : null,
                    ]}
                  >
                    {r.label}
                  </Text>
                  <Text style={styles.btnN}>{r.n}</Text>
                </Pressable>
              ))}

              <Pressable
                onPress={async () => {
                  await resetDeck(sourceId);
                  setRecs({});
                }}
                style={styles.reset}
              >
                <Text style={styles.resetText}>↺ Reset this deck</Text>
              </Pressable>
            </>
          )}
        </ScrollView>
      </View>
    );
  }

  if (phase === "done") {
    return (
      <View style={styles.root}>
        <Stack.Screen options={{ title: source.title }} />
        {header("Session complete", backToPick)}
        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.deckName}>{source.title}</Text>
          <Text style={styles.legend}>
            {tally.hard + tally.medium + tally.easy} cards reviewed
          </Text>
          <View style={styles.tally}>
            <Tile n={tally.hard} label="hard" color={HARD} styles={styles} />
            <Tile n={tally.medium} label="medium" color={MEDIUM} styles={styles} />
            <Tile n={tally.easy} label="easy" color={EASY} styles={styles} />
          </View>
          {stats.hard > 0 && (
            <Pressable onPress={() => start("hard")} style={[styles.btn, styles.btnPrimary]}>
              <Text style={[styles.btnLabel, { color: palette.accent }]}>
                Drill remaining hard
              </Text>
              <Text style={styles.btnN}>{stats.hard}</Text>
            </Pressable>
          )}
          <Pressable onPress={backToPick} style={styles.btn}>
            <Text style={styles.btnLabel}>Back to this deck</Text>
            <Text style={styles.btnN}>→</Text>
          </Pressable>
          <Pressable onPress={() => router.push("/drill" as never)} style={styles.btn}>
            <Text style={styles.btnLabel}>Next weakest deck</Text>
            <Text style={styles.btnN}>→</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  const card = queue[i];
  if (!card) return <View style={styles.root} />;

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: source.title }} />
      {header(source.title, backToPick)}
      <ScrollView contentContainerStyle={styles.body}>
        <DrillCard
          key={i}
          sourceId={sourceId}
          card={card}
          onGrade={grade}
          onExit={backToPick}
        />
      </ScrollView>
    </View>
  );
}

function Tile({
  n, label, color, styles,
}: { n: number; label: string; color: string; styles: ReturnType<typeof makeStyles> }) {
  return (
    <View style={styles.tile}>
      <Text style={[styles.tileN, { color }]}>{n}</Text>
      <Text style={styles.tileLabel}>{label}</Text>
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: p.bg },
    center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: p.bg },
    header: {
      flexDirection: "row", alignItems: "center", gap: 4,
      paddingHorizontal: 12, paddingVertical: 12,
      borderBottomWidth: 1, borderBottomColor: p.border, backgroundColor: p.surface,
    },
    back: { paddingHorizontal: 6, paddingVertical: 2 },
    backGlyph: { color: p.textMuted, fontSize: 22, lineHeight: 24 },
    title: { flex: 1, color: p.textStrong, fontSize: 15, fontWeight: "600" },
    counter: { color: p.textMuted, fontSize: 12, fontFamily: MONO_FONT },
    // Keep the column readable on desktop; the sidebar layout gives this
    // screen the full remaining width, which is far too wide for a card.
    body: {
      padding: 16,
      paddingBottom: 48,
      width: "100%",
      maxWidth: 720,
      alignSelf: "center",
    },
    dim: { color: p.textMuted, fontSize: 14 },
    stack: {
      flexDirection: "row", height: 7, borderRadius: 4, overflow: "hidden",
      marginBottom: 6, backgroundColor: p.border,
    },
    legend: { color: p.textMuted, fontSize: 11.5, fontFamily: MONO_FONT, marginBottom: 18 },
    deckName: { color: p.textStrong, fontSize: 16, fontWeight: "600" },
    btn: {
      flexDirection: "row", justifyContent: "space-between", alignItems: "center",
      paddingHorizontal: 14, paddingVertical: 13, borderRadius: 10,
      borderWidth: 1, borderColor: p.border, backgroundColor: p.surface, marginBottom: 8,
    },
    btnPrimary: { borderColor: p.accent },
    btnPressed: { backgroundColor: p.surfacePressed },
    btnDisabled: { opacity: 0.4 },
    btnLabel: { color: p.textStrong, fontSize: 14, fontWeight: "600" },
    btnN: { color: p.textMuted, fontSize: 12.5, fontFamily: MONO_FONT },
    reset: { marginTop: 14, paddingVertical: 6 },
    resetText: { color: p.textMuted, fontSize: 13 },
    tally: { flexDirection: "row", gap: 10, marginTop: 16, marginBottom: 20 },
    tile: {
      flex: 1, alignItems: "center", paddingVertical: 12, borderRadius: 10,
      borderWidth: 1, borderColor: p.border, backgroundColor: p.surface,
    },
    tileN: { fontSize: 22, fontFamily: MONO_FONT },
    tileLabel: { color: p.textMuted, fontSize: 11 },
  });
}
