import type { Palette } from "../lib/theme";

/** Colours only the stats page has, for each theme. Text never takes one of these. */
export interface StatsColours {
  /** The active decks, in plan order. */
  decks: readonly string[];
  otherDecks: string;
  /** A day under the quota. */
  under: string;
  quotaLine: string;
  calendar: { none: string; under: string; hit: string; double: string; frozen: string };
  standing: { easy: string; medium: string; hard: string; unseen: string };
  active: Chip;
  graduated: Chip;
}

interface Chip {
  color: string;
  backgroundColor: string;
  borderColor: string;
}

const DARK: StatsColours = {
  decks: ["#338ced", "#e76624", "#00a888", "#9887ef"],
  otherDecks: "#5b6478",
  under: "#7a6220",
  quotaLine: "#5c4a17",
  calendar: {
    none: "#1e2431", under: "#5a4712", hit: "#b98c1a", double: "#ffd766", frozen: "#263a6e",
  },
  standing: { easy: "#7c9cff", medium: "#4b5d99", hard: "#e0795c", unseen: "#2a3142" },
  active: { color: "#fbbf24", backgroundColor: "#1c1808", borderColor: "#5c4a17" },
  graduated: { color: "#5fd39a", backgroundColor: "#0f1f18", borderColor: "#1f4d3a" },
};

const LIGHT: StatsColours = {
  decks: ["#257de0", "#f47230", "#00b894", "#6a4ce2"],
  otherDecks: "#98a1b3",
  under: "#e8cf94",
  quotaLine: "#d3b160",
  // More cards are darker here, as they are lighter on the dark theme.
  calendar: {
    none: "#e8ebf2", under: "#f3dc9f", hit: "#dba520", double: "#8f6000", frozen: "#a9bcf5",
  },
  standing: { easy: "#3253c7", medium: "#9fb1ea", hard: "#d9603f", unseen: "#d8dce4" },
  active: { color: "#7a5300", backgroundColor: "#fdf4db", borderColor: "#e3c778" },
  graduated: { color: "#11643c", backgroundColor: "#e6f6ed", borderColor: "#a3d8bb" },
};

export const statsColours = (palette: Palette): StatsColours =>
  palette.scheme === "light" ? LIGHT : DARK;
