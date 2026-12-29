import { Text } from "react-native";

/** Native stub, for the reason given in ChevronsIcon.tsx. */
export function FlameIcon({
  size = 18,
  color,
  lit = false,
}: {
  size?: number;
  color: string;
  lit?: boolean;
}) {
  return <Text style={{ color, fontSize: size, lineHeight: size + 2 }}>{lit ? "▲" : "△"}</Text>;
}
