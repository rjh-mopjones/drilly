import { Text } from "react-native";
import { useTheme } from "../lib/theme";

/** Native stub, for the reason given in ChevronsIcon.tsx. */
export function ProgressRing({ count, total }: { count: number; total: number }) {
  const palette = useTheme();
  return <Text style={{ color: palette.textStrong }}>{count}/{total} cards</Text>;
}
