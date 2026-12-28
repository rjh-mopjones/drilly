import { useCallback, useMemo, useState } from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { router, useFocusEffect } from "expo-router";
import Markdown from "react-native-markdown-display";
import * as Clipboard from "expo-clipboard";
import { markdownRules } from "./CodeBlock";
import type { Card, Label } from "../lib/drill";
import { useSettings } from "../lib/settings";
import {
  useTheme, EASY, HARD, MEDIUM, MONO_FONT, UI_FONT, type Palette,
} from "../lib/theme";

interface Props {
  sourceId: string;
  card: Card;
  /** Shown with the topic after reveal, for a session that mixes decks. */
  deckTitle?: string;
  onGrade: (label: Label) => void;
  /** Escape on web. */
  onExit: () => void;
}

/**
 * One flashcard: the question, then the answer and the three grades.
 *
 * The front shows the question ONLY. Its topic and number are held back until
 * reveal, because seeing "Caching" above the question gives the answer away,
 * which would make this a reading exercise rather than a test.
 *
 * The revealed state lives here, so give each card in a queue its own `key`.
 */
export function DrillCard({ sourceId, card, deckTitle, onGrade, onExit }: Props) {
  const palette = useTheme();
  const settings = useSettings();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const mdStyles = useMemo(
    () => makeMarkdownStyles(palette, settings.fontScale),
    [palette, settings.fontScale],
  );
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  // Copy the revealed card as Markdown — the same shape the reader's copy
  // button produces, so it pastes into a notes app or a chat for follow-up.
  const copyCard = useCallback(async () => {
    const heading = card.number ? `${card.topic} · ${card.number}` : card.topic;
    const text = `# ${heading}\n## ${card.question}\n\n${card.answer.trim()}\n`;
    try {
      await Clipboard.setStringAsync(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard write can fail on rare platforms; the missing tick says so.
    }
  }, [card]);

  // Same keyboard contract the reader already uses: Space reveals, and here
  // 1/2/3 grade and C copies. Guarded against text inputs exactly as ItemView does.
  //
  // Only while the screen is focused: the stack keeps screens mounted under the
  // current one, and a session left there would otherwise grade its own card on
  // the same key press.
  useFocusEffect(useCallback(() => {
    if (Platform.OS !== "web" || typeof document === "undefined") return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.matches?.("input, textarea, [contenteditable='true']")) return;
      if (e.code === "Space") { e.preventDefault(); setFlipped(true); }
      else if (flipped && ["Digit1", "Digit2", "Digit3"].includes(e.code)) {
        e.preventDefault();
        onGrade((["hard", "medium", "easy"] as Label[])[Number(e.code.slice(5)) - 1]);
      } else if (flipped && e.code === "KeyC" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        copyCard();
      } else if (e.code === "Escape") { e.preventDefault(); onExit(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [flipped, onGrade, onExit, copyCard]));

  return (
    <>
      <View style={styles.card}>
        <Text style={styles.question}>{card.question}</Text>
        {flipped && (
          <>
            <View style={styles.answer}>
              <Markdown style={mdStyles} rules={markdownRules}>
                {card.answer}
              </Markdown>
            </View>
            <View style={styles.src}>
              <View style={styles.srcFrom}>
                {deckTitle && (
                  <Text style={styles.srcDeck} numberOfLines={1}>{deckTitle}</Text>
                )}
                <Text style={styles.srcText} numberOfLines={1}>
                  {card.topic}
                  {card.number ? ` · ${card.number}` : ""}
                </Text>
              </View>
              <View style={styles.srcActions}>
                <Pressable
                  onPress={copyCard}
                  accessibilityLabel="Copy question and answer to clipboard"
                  hitSlop={8}
                >
                  <Text style={styles.srcOpen}>{copied ? "Copied ✓" : "Copy ⧉"}</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    router.push(`/reader/${sourceId}/${card.itemId}` as never)
                  }
                  hitSlop={8}
                >
                  <Text style={styles.srcOpen}>Open ↗</Text>
                </Pressable>
              </View>
            </View>
          </>
        )}
      </View>

      {flipped ? (
        <View style={styles.grades}>
          <Grade label="Hard" k="1" color={HARD} onPress={() => onGrade("hard")} styles={styles} />
          <Grade label="Medium" k="2" color={MEDIUM} onPress={() => onGrade("medium")} styles={styles} />
          <Grade label="Easy" k="3" color={EASY} onPress={() => onGrade("easy")} styles={styles} />
        </View>
      ) : (
        <Pressable onPress={() => setFlipped(true)} style={styles.reveal}>
          <Text style={styles.revealLabel}>Show answer</Text>
        </Pressable>
      )}
    </>
  );
}

function Grade({
  label, k, color, onPress, styles,
}: {
  label: string; k: string; color: string; onPress: () => void;
  styles: ReturnType<typeof makeStyles>;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.grade, pressed && styles.gradePressed]}>
      <Text style={[styles.gradeLabel, { color }]}>{label}</Text>
      <Text style={styles.gradeKey}>{k}</Text>
    </Pressable>
  );
}

function makeMarkdownStyles(p: Palette, scale: number) {
  return {
    body: { color: p.text, fontSize: 14 * scale, fontFamily: UI_FONT },
    // paddingVertical is not optional here. react-native-markdown-display's
    // default code_inline carries `padding: 10`, and overriding only
    // paddingHorizontal leaves the vertical 10 in place — a 57px-tall inline
    // span inside a 14px line, which spills over the lines above and below and
    // covers the prose. Matches ItemView, which sets it for the same reason.
    code_inline: {
      color: p.codeFg, backgroundColor: p.codeBg, fontFamily: MONO_FONT,
      fontSize: 12.5 * scale, paddingHorizontal: 4, paddingVertical: 1,
      borderRadius: 4,
      // Both of these override library defaults rather than being decoration.
      // The default border colour is a hardcoded light-theme #CCC that glares
      // on a dark card, and it is drawn on every fragment when the span wraps,
      // so it reads as a stray rule across the line above.
      borderWidth: 1, borderColor: p.border,
    },
    fence: { backgroundColor: p.codeBg, borderRadius: 8, padding: 10 },
    strong: { color: p.textStrong, fontWeight: "700" as const },
    bullet_list: { marginTop: 4 },
  };
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    card: {
      borderWidth: 1, borderColor: p.border, backgroundColor: p.surface,
      borderRadius: 12, padding: 18,
    },
    question: { color: p.textStrong, fontSize: 17, fontWeight: "600", lineHeight: 24 },
    answer: { marginTop: 12 },
    src: {
      flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12,
      marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: p.border,
    },
    srcFrom: { flexShrink: 1, gap: 3 },
    srcDeck: { color: p.text, fontSize: 12, fontWeight: "600" },
    srcText: { color: p.textMuted, fontSize: 12, fontFamily: MONO_FONT },
    srcActions: { flexDirection: "row", gap: 16, flexShrink: 0 },
    srcOpen: { color: p.accent, fontSize: 12 },
    reveal: {
      alignItems: "center", marginTop: 18, marginBottom: 8,
      paddingHorizontal: 14, paddingVertical: 13, borderRadius: 10,
      borderWidth: 1, borderColor: p.accent, backgroundColor: p.surface,
    },
    revealLabel: { color: p.accent, fontSize: 14, fontWeight: "600" },
    grades: { flexDirection: "row", gap: 8, marginTop: 18 },
    grade: {
      flex: 1, alignItems: "center", paddingVertical: 12, borderRadius: 10,
      borderWidth: 1, borderColor: p.border, backgroundColor: p.surface,
    },
    gradePressed: { backgroundColor: p.surfacePressed },
    gradeLabel: { fontSize: 14, fontWeight: "600" },
    gradeKey: { color: p.textMuted, fontSize: 10.5, fontFamily: MONO_FONT, marginTop: 3 },
  });
}
