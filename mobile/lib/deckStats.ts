import type { DeckRecords, DeckStats } from "./drill";

/**
 * Deck standings worked out from stored labels and the manifest's card count,
 * so a list of every deck costs no markdown parsing. Pure: drill.ts is imported
 * for its types only, as in daily.ts.
 */

export function statsFromRecords(total: number, recs: DeckRecords): DeckStats {
  let hard = 0, medium = 0, easy = 0;
  for (const r of Object.values(recs)) {
    if (r.label === "hard") hard++;
    else if (r.label === "medium") medium++;
    else easy++;
  }
  return {
    total, hard, medium, easy,
    unseen: Math.max(0, total - hard - medium - easy),
    mastery: total ? (easy + medium * 0.5) / total : 0,
  };
}

/** How many of a deck's cards carry a label. */
export const seenCount = (st: DeckStats): number => st.hard + st.medium + st.easy;

// Sentinel rank for a deck with no labels at all, below every real weakness
// score (the lowest of which is 0, an attempted deck graded entirely easy).
const UNATTEMPTED = -1;

/**
 * Weakest-first, but only among decks actually attempted. Ranking on mastery
 * alone put untouched decks at the top: mastery is 0 both for a deck of
 * all-hards and for one never opened, so the two tied and manifest order
 * broke the tie. Weakness is instead the weighted count of what you got
 * wrong (hard = 1, medium = 0.5), and an unattempted deck scores -1 so it
 * sorts below every attempted one — there is nothing known to be weak in it.
 */
export function weakestFirst<T extends { id: string }>(
  decks: T[],
  stats: Record<string, DeckStats>,
): T[] {
  const weakness = (id: string) => {
    const st = stats[id];
    if (!st || !seenCount(st)) return UNATTEMPTED;
    return st.hard + st.medium * 0.5;
  };
  return decks
    .map((deck, i) => ({ deck, i, w: weakness(deck.id) }))
    .sort((a, b) => b.w - a.w || a.i - b.i)
    .map((x) => x.deck);
}
