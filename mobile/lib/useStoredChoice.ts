import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * One of a few options, remembered on this device: the first until another is
 * picked. Null until it has been read. `options` must be a constant.
 */
export function useStoredChoice<T extends string>(
  key: string,
  options: readonly T[],
): [T | null, (next: T) => void] {
  const [choice, setChoice] = useState<T | null>(null);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(key)
      .catch(() => null)
      .then((stored) => {
        if (!cancelled) setChoice(options.find((option) => option === stored) ?? options[0]);
      });
    return () => { cancelled = true; };
  }, [key, options]);

  const choose = useCallback(
    (next: T) => {
      setChoice(next);
      // It still applies until the page closes if it cannot be stored.
      AsyncStorage.setItem(key, next).catch(() => {});
    },
    [key],
  );

  return [choice, choose];
}
