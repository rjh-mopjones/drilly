import type { CalendarDay, Unit } from "../lib/stats";

/**
 * Native stubs, for the reason given in ChevronsIcon.tsx. The charts themselves are
 * in StatsCharts.web.tsx.
 */

export interface CardsChartProps {
  width: number;
  unit: Unit;
  kind: "bars" | "line";
  /** Oldest first. */
  bars: {
    count: number;
    /** Under the axis. */
    label: string;
    /** In the box shown when the bar is picked. */
    name: string;
    frozen: boolean;
    /** Before the first card, or a today still without one. The line leaves these out. */
    blank: boolean;
  }[];
  accessibilityLabel: string;
}

export interface DecksChartProps {
  width: number;
  /** Under the axis, oldest first. */
  labels: string[];
  /** From the bottom up, each with a count per label. */
  series: { colour: string; counts: number[] }[];
  accessibilityLabel: string;
}

export interface WeekdayChartProps {
  width: number;
  /** Monday first. */
  days: { label: string; average: number | null }[];
  accessibilityLabel: string;
}

export interface CalendarChartProps {
  width: number;
  weeks: CalendarDay[][];
  accessibilityLabel: string;
}

export const CardsChart = (_: CardsChartProps) => null;
export const DecksChart = (_: DecksChartProps) => null;
export const WeekdayChart = (_: WeekdayChartProps) => null;
export const CalendarChart = (_: CalendarChartProps) => null;
