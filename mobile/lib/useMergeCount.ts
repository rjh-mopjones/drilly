import { useSyncExternalStore } from "react";
import { progressMerged } from "./syncState";

let merges = 0;
progressMerged.subscribe(() => { merges++; });

/**
 * Goes up each time sync writes to this device. As a dependency of an effect
 * that reads progress from storage, it makes an open screen read it again.
 */
export function useMergeCount(): number {
  return useSyncExternalStore(progressMerged.subscribe, () => merges, () => merges);
}
