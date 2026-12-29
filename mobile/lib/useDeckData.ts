import { useEffect, useMemo, useState } from "react";
import type { DayLog } from "./daily";
import {
  loadHistory, loadPlan, loadStandings, loadTitles, localDeckIds,
} from "./dailyStore";
import { loadDeck, type DeckRecords } from "./drill";
import { useManifest } from "./manifest";
import type { DeckData } from "./stats";

/**
 * What the stats page needs to know about decks, or null until it is read. Read
 * again with the day log. Nothing is written, not even the titles, which Today keeps.
 */
export function useDeckData(day: { log: DayLog } | null): DeckData | null {
  const { sources } = useManifest();
  const [stored, setStored] = useState<Omit<DeckData, "sources"> | null>(null);

  useEffect(() => {
    if (!day) return;
    let cancelled = false;
    (async () => {
      const [history, plan, titles, standings, ids] = await Promise.all([
        // It rejects if storage cannot be read, so that nothing is saved over it.
        loadHistory().catch(() => ({})),
        loadPlan(),
        loadTitles(),
        loadStandings(),
        localDeckIds().catch(() => []),
      ]);
      const records: Record<string, DeckRecords> = {};
      for (const id of ids) records[id] = await loadDeck(id);
      if (!cancelled) setStored({ history, plan, titles, standings, records });
    })();
    return () => { cancelled = true; };
  }, [day]);

  return useMemo(() => stored && { ...stored, sources }, [stored, sources]);
}
