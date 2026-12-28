import { useCallback, useMemo, useState } from "react";
import { useFocusEffect } from "expo-router";
import { statsFromRecords, weakestFirst } from "./deckStats";
import { loadDeck, type DeckStats } from "./drill";
import { useManifest } from "./manifest";
import type { SourceConfig } from "./parser";
import { useMergeCount } from "./useMergeCount";

export interface DrillDecks {
  /** Every drillable source, weakest known first. */
  decks: SourceConfig[];
  /** By source id. Empty until the labels have been read. */
  stats: Record<string, DeckStats>;
}

/**
 * Card totals come from `drillCards` in the manifest (see
 * scripts/backfill-drill-counts.ts) rather than from parsing: opening a deck
 * list must not cost ~50 markdown parses. Sources without that field are not
 * question-shaped and never appear.
 */
export function useDrillDecks(): DrillDecks {
  const { sources } = useManifest();
  const [stats, setStats] = useState<Record<string, DeckStats>>({});
  const merges = useMergeCount();

  const drillable = useMemo(
    () => sources.filter((s) => typeof s.drillCards === "number" && s.drillCards > 0),
    [sources],
  );

  // Re-read on focus so returning from a session shows the new numbers, and
  // after a sync.
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        const next: Record<string, DeckStats> = {};
        for (const s of drillable) {
          next[s.id] = statsFromRecords(s.drillCards ?? 0, await loadDeck(s.id));
        }
        if (!cancelled) setStats(next);
      })();
      return () => { cancelled = true; };
    }, [drillable, merges]),
  );

  const decks = useMemo(() => weakestFirst(drillable, stats), [drillable, stats]);
  return { decks, stats };
}
