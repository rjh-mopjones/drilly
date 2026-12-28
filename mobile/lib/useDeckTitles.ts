import { useCallback, useEffect, useState } from "react";
import type { DeckPlan, DeckTitles } from "./daily";
import { rememberTitles } from "./dailyStore";
import { useManifest } from "./manifest";

/** Looks up a planned deck's title, including one the manifest lacks offline. */
export function useDeckTitles(plan: DeckPlan | null): (id: string) => string {
  const { sources } = useManifest();
  const [titles, setTitles] = useState<DeckTitles | null>(null);

  useEffect(() => {
    if (!plan) return;
    let cancelled = false;
    rememberTitles(sources).then((next) => { if (!cancelled) setTitles(next); });
    return () => { cancelled = true; };
  }, [plan, sources]);

  return useCallback(
    (id) => {
      const title = sources.find((s) => s.id === id)?.title ?? titles?.[id];
      // Blank rather than a flash of the raw id while the titles load.
      return title ?? (titles ? id : "");
    },
    [sources, titles],
  );
}
