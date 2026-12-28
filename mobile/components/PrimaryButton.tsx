import { Pressable, StyleSheet, Text } from "react-native";
import { useTheme } from "../lib/theme";

/** The one main action of a daily drill screen. */
export function PrimaryButton({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const palette = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      role="button"
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: palette.drill },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { height: 52, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.4 },
  // Dark on the drill yellow in both schemes; white would not be readable.
  label: { color: "#0b0d12", fontSize: 16, fontWeight: "700" },
});
