import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import type { DayLog } from "./daily";
import { loadDayLog } from "./dailyStore";
import { useMergeCount } from "./useMergeCount";

/**
 * The day log and the time it was read, or null until then. Read again when the
 * screen gains focus, when sync changes it, and when the app comes back to the front: a phone resumes
 * the page it left, and by then "today" can be a different day.
 */
export function useDayLog(): { log: DayLog; now: number } | null {
  const [state, setState] = useState<{ log: DayLog; now: number } | null>(null);
  const merges = useMergeCount();

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      const read = async () => {
        const log = await loadDayLog();
        if (!cancelled) setState({ log, now: Date.now() });
      };
      read();
      if (typeof document === "undefined") return () => { cancelled = true; };

      const onVisible = () => {
        if (document.visibilityState === "visible") read();
      };
      document.addEventListener("visibilitychange", onVisible);
      return () => {
        cancelled = true;
        document.removeEventListener("visibilitychange", onVisible);
      };
    }, [merges]),
  );

  return state;
}
