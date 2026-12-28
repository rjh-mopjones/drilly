import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { findUpdate } from "../lib/appUpdate";
import { postToShell, UPDATE_EVENT, type UpdateStatus } from "../lib/shell";
import { useTheme, type Palette } from "../lib/theme";

type Phase =
  | { status: "idle" | "checking" | "upToDate" | "checkFailed" }
  | UpdateStatus;

/** Settings → Android app, inside an app that can install its own updates. */
export function AppUpdateSection({ version }: { version: string }) {
  const palette = useTheme();
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const [phase, setPhase] = useState<Phase>({ status: "idle" });
  const [newTag, setNewTag] = useState<string | null>(null);

  useEffect(() => {
    const onUpdate = (e: Event) => setPhase((e as CustomEvent<UpdateStatus>).detail);
    window.addEventListener(UPDATE_EVENT, onUpdate);
    return () => window.removeEventListener(UPDATE_EVENT, onUpdate);
  }, []);

  const check = async () => {
    setPhase({ status: "checking" });
    try {
      const tag = await findUpdate(version);
      setNewTag(tag);
      setPhase({ status: tag ? "idle" : "upToDate" });
    } catch {
      setPhase({ status: "checkFailed" });
    }
  };

  const install = () => {
    setPhase({ status: "downloading", progress: null });
    postToShell({ type: "installUpdate" });
  };

  const busy = ["checking", "downloading", "installing"].includes(phase.status);
  const message = messageFor(phase);

  return (
    <View>
      <Text style={styles.version}>Installed version {version}</Text>
      <Pressable
        onPress={newTag ? install : check}
        disabled={busy}
        style={({ pressed }) => [styles.button, (pressed || busy) && styles.buttonDim]}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>
          {busyLabel(phase) ?? (newTag ? `Update to ${newTag}` : "Check for updates")}
        </Text>
      </Pressable>
      {message && <Text style={styles.hint}>{message}</Text>}
    </View>
  );
}

function busyLabel(phase: Phase): string | null {
  switch (phase.status) {
    case "checking":
      return "Checking…";
    case "downloading":
      return phase.progress === null ? "Downloading…" : `Downloading ${phase.progress}%`;
    case "installing":
      return "Installing…";
    default:
      return null;
  }
}

function messageFor(phase: Phase): string | null {
  switch (phase.status) {
    case "upToDate":
      return "Up to date";
    case "checkFailed":
      return "Could not check for updates. Try again when you are online.";
    case "failed":
      return "The update could not be installed from here, so the download was opened in your browser.";
    default:
      return null;
  }
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    version: { color: p.text, fontSize: 14, marginBottom: 12 },
    button: {
      alignSelf: "flex-start",
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 8,
      backgroundColor: p.accent,
    },
    buttonDim: { opacity: 0.75 },
    buttonText: {
      color: p.scheme === "light" ? "#ffffff" : "#0b0d12",
      fontSize: 14,
      fontWeight: "600",
    },
    hint: { color: p.textMuted, fontSize: 12, marginTop: 8, lineHeight: 16 },
  });
}
