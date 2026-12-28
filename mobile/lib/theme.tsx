import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";
import { useSettings } from "./settings";

/**
 * Monospace stack for all code rendering. JetBrains Mono (IntelliJ's font)
 * is self-hosted at /fonts/*.woff2 and declared via @font-face in
 * app/+html.tsx; the rest are platform fallbacks if the woff2 hasn't
 * loaded yet (or on a true-native render, which doesn't currently happen
 * since native is a WebView shell). Comma-separated families are valid on
 * react-native-web (passed straight through to CSS font-family).
 */
/**
 * UI font stack. react-native-web applies its own default to <Text>, but raw
 * DOM nodes (the React Flow diagram) inherit the browser default, which is a
 * serif. Anything hand-rendering DOM should use this so it matches the app.
 */
export const UI_FONT =
  'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const MONO_FONT =
  '"JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';

/** Drill label colours, the same in both schemes. */
export const HARD = "#f2777a";
export const MEDIUM = "#fbbf24";
export const EASY = "#6ee7a8";

export interface Palette {
  /** Primary surface — page background. */
  bg: string;
  /** Chrome bars (header, tab bar, indicator). */
  surface: string;
  /** Subtle pressed/hover background. */
  surfacePressed: string;
  /** Dividers + outlines. */
  border: string;
  /** Body copy. */
  text: string;
  /** Labels / metadata. */
  textMuted: string;
  /** Headings / strong emphasis. */
  textStrong: string;
  /** Primary action (links, active chip, accents). */
  accent: string;
  /** The Drill mark (chevrons). Yellow so it reads as its own thing. */
  drill: string;
  /** Inline + fenced code background. */
  codeBg: string;
  /** Code foreground (for fenced blocks). */
  codeFg: string;
  /** Foreground for warnings / error banners. */
  errorFg: string;
  /** Background for error banners. */
  errorBg: string;
  /** Border for error banners. */
  errorBorder: string;
  /** "dark" or "light" — handed to <StatusBar style={...}>. */
  scheme: "dark" | "light";
}

const DARK: Palette = {
  bg: "#0b0d12",
  surface: "#11141b",
  surfacePressed: "#161a23",
  border: "#232938",
  text: "#d6dae4",
  textMuted: "#8a93a6",
  textStrong: "#ffffff",
  accent: "#7c9cff",
  drill: "#fbbf24",
  codeBg: "#1f2028",
  codeFg: "#d6dae4",
  errorFg: "#fbbf24",
  errorBg: "#3a2625",
  errorBorder: "#7a3b3a",
  scheme: "dark",
};

const LIGHT: Palette = {
  bg: "#ffffff",
  surface: "#f5f6f9",
  surfacePressed: "#e8ebf2",
  border: "#d8dce4",
  text: "#1d2330",
  textMuted: "#5b6577",
  textStrong: "#0b0d12",
  accent: "#3253c7",
  drill: "#ca8a04",
  codeBg: "#f0f1f5",
  codeFg: "#1d2330",
  errorFg: "#a14a00",
  errorBg: "#fff3e0",
  errorBorder: "#f0c896",
  scheme: "light",
};

const ThemeContext = createContext<Palette | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { themeMode } = useSettings();
  const systemScheme = useColorScheme();

  const palette = useMemo(() => {
    const effective =
      themeMode === "system" ? (systemScheme ?? "dark") : themeMode;
    return effective === "light" ? LIGHT : DARK;
  }, [themeMode, systemScheme]);

  return (
    <ThemeContext.Provider value={palette}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): Palette {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be inside <ThemeProvider>");
  return ctx;
}
