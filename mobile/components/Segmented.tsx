import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Palette } from "../lib/theme";

interface SegmentedOption<T extends string | number> {
  value: T;
  label: string;
}

/** A row of choices, or a column if `stacked`, one of them selected. */
export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  palette,
  disabled = false,
  stacked = false,
}: {
  value: T;
  options: SegmentedOption<T>[];
  onChange: (next: T) => void;
  palette: Palette;
  disabled?: boolean;
  /** For labels too long to share a phone's width. */
  stacked?: boolean;
}) {
  const styles = makeStyles(palette);
  return (
    <View style={[styles.segmented, stacked && styles.stacked, disabled && styles.segmentedDisabled]}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={String(opt.value)}
            onPress={() => {
              if (!disabled) onChange(opt.value);
            }}
            style={[!stacked && styles.shared, styles.segment, active && styles.segmentActive]}
          >
            <Text
              style={[
                styles.segmentLabel,
                active && styles.segmentLabelActive,
              ]}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    segmented: {
      flexDirection: "row",
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 8,
      overflow: "hidden",
    },
    segmentedDisabled: {
      opacity: 0.5,
    },
    stacked: {
      flexDirection: "column",
    },
    shared: {
      flex: 1,
    },
    segment: {
      paddingVertical: 10,
      alignItems: "center",
      backgroundColor: p.surface,
    },
    segmentActive: {
      backgroundColor: p.accent,
    },
    segmentLabel: {
      color: p.text,
      fontSize: 13,
      fontWeight: "500",
    },
    segmentLabelActive: {
      color: p.scheme === "light" ? "#ffffff" : "#0b0d12",
      fontWeight: "600",
    },
  });
}
