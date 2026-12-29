import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Pressable,
  Text,
  View,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { useManifest } from "../lib/manifest";
import { refreshSource, warmExternalCaches } from "../lib/content";
import {
  formatRelativeTime,
  getLastFullRefresh,
  setLastFullRefresh,
  setLastRefreshed,
} from "../lib/storage";
import { syncAll } from "../lib/drillSync";
import { useTheme, type Palette } from "../lib/theme";

/**
 * The library's name in the home header, and its refresh: a tap refreshes the
 * manifest AND every source's markdown in parallel. `children` are the name and
 * the source count; an "Updated {relative}" line sits under them so the user can
 * see at a glance when the library last reloaded. A long press is the header's
 * way into Settings (`onLongPress`), which is why the text cannot be selected:
 * a hold would otherwise start a selection in the Android WebView.
 *
 * Also runs a two-way Drill sync when a sync word is set, so "refresh" means
 * everything the library holds, not just its markdown. No-op when Drill is
 * ephemeral.
 *
 * Each per-source `refreshSource` is wrapped in `.catch(() => {})` so a
 * single failing source (e.g. a 404 on a stale manifest entry) doesn't
 * abort the others. The final timestamp is only written once the whole
 * sweep settles. The sync is the one failure NOT swallowed silently: a user
 * who believes their progress is backed up when it is not has been misled.
 */
export function RefreshAllButton({
  children,
  onLongPress,
}: {
  children: ReactNode;
  onLongPress?: () => void;
}) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const { sources, refresh: refreshManifest } = useManifest();
  const [busy, setBusy] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [syncFailed, setSyncFailed] = useState(false);
  const spin = useRef(new Animated.Value(0)).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  // Re-hydrate label when the home screen regains focus (e.g. after the
  // user toggled a setting and bounced back).
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        const ts = await getLastFullRefresh();
        if (!cancelled) {
          setLabel(ts ? formatRelativeTime(ts) : null);
        }
      })();
      return () => {
        cancelled = true;
      };
    }, []),
  );

  const onPress = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    spin.setValue(0);
    loopRef.current = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 800,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loopRef.current.start();

    let syncOk = true;
    try {
      await Promise.all([
        refreshManifest().catch(() => {}),
        ...sources.map((s) => refreshSource(s).catch(() => {})),
        warmExternalCaches(),
        syncAll().catch(() => {
          syncOk = false;
        }),
      ]);
      setSyncFailed(!syncOk);
      const now = Date.now();
      await setLastFullRefresh(now);
      // Bring per-source labels in sync so the SourceCards' "updated Xh ago"
      // sublines match the global timestamp until the user refreshes one
      // individually again.
      await Promise.all(sources.map((s) => setLastRefreshed(s.id, now)));
      setLabel(formatRelativeTime(now));
    } finally {
      loopRef.current?.stop();
      loopRef.current = null;
      spin.setValue(0);
      setBusy(false);
    }
  }, [busy, sources, refreshManifest, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      disabled={busy}
      style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
      accessibilityLabel="Refresh all sources and sync Drill progress"
      accessibilityHint={
        label
          ? `Library was last refreshed ${label}. Tap to refresh now.`
          : "Tap to refresh the manifest and every source."
      }
      accessibilityActions={
        onLongPress ? [{ name: "longpress", label: "Open settings" }] : undefined
      }
      onAccessibilityAction={(event) => {
        if (event.nativeEvent.actionName === "longpress") onLongPress?.();
      }}
    >
      {children}
      <View style={styles.status}>
        <Text style={styles.label} numberOfLines={1}>
          {busy
            ? "Refreshing…"
            : syncFailed
              ? "Sync failed"
              : label
                ? `Updated ${label}`
                : "Never refreshed"}
        </Text>
        <Animated.Text style={[styles.glyph, { transform: [{ rotate }] }]}>
          ↻
        </Animated.Text>
      </View>
    </Pressable>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    wrapper: { alignSelf: "flex-start", userSelect: "none" },
    pressed: { opacity: 0.6 },
    status: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 2 },
    glyph: {
      color: p.textMuted,
      fontSize: 13,
      lineHeight: 15,
    },
    label: {
      color: p.textMuted,
      fontSize: 11,
    },
  });
}
