import { useState } from "react";
import { DAILY_QUOTA } from "../lib/daily";
import { axisTicks, type CalendarDay } from "../lib/stats";
import { useTheme, UI_FONT, type Palette } from "../lib/theme";
import { statsColours } from "./statsColours";
import type {
  CalendarChartProps, CardsChartProps, DecksChartProps, WeekdayChartProps,
} from "./StatsCharts";

/** Room for the numbers left of the plot. */
const AXIS = 28;
/** From the baseline to the bottom of the labels under it. */
const LABELS = 18;
const FONT_SIZE = 11;
/** About how wide a character of the axis labels is. */
const CHAR = 6;
const GAP = 2;

const textStyle = { fontFamily: UI_FONT, fontSize: FONT_SIZE };

/** Where each of `count` bars goes between `left` and `width`. */
function slots(count: number, left: number, width: number) {
  const slot = (width - left) / count;
  const bar = Math.min(28, slot * 0.7);
  return { bar, centre: (i: number) => left + slot * (i + 0.5) };
}

/** A bar with rounded top corners, standing on `bottom`. */
function barPath(x: number, bottom: number, width: number, height: number, round = true): string {
  const r = round ? Math.min(3.5, width / 2, height) : 0;
  return (
    `M${x} ${bottom}V${bottom - height + r}a${r} ${r} 0 0 1 ${r} ${-r}` +
    `h${width - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}V${bottom}z`
  );
}

const shortNumber = (n: number) => (n >= 1000 ? `${n / 1000}k` : String(n));

/** The horizontal lines, with their values on the left. */
function Grid({
  ticks, y, width, palette, quota,
}: {
  ticks: number[];
  y: (count: number) => number;
  width: number;
  palette: Palette;
  quota?: string;
}) {
  // A line too near the quota's would run into its number.
  const plain = quota
    ? ticks.filter((t) => t === 0 || Math.abs(y(t) - y(DAILY_QUOTA)) >= FONT_SIZE + 2)
    : ticks;
  const line = (value: number, stroke: string, dash?: string) => (
    <g key={value}>
      <line x1={AXIS} x2={width} y1={y(value)} y2={y(value)} stroke={stroke} strokeDasharray={dash} />
      <text x={AXIS - 6} y={y(value) + 4} textAnchor="end" fill={palette.textMuted} style={textStyle}>
        {shortNumber(value)}
      </text>
    </g>
  );
  return (
    <>
      {plain.map((value) => line(value, palette.border))}
      {quota && line(DAILY_QUOTA, quota, "4 3")}
    </>
  );
}

/**
 * The labels that fit under the bars: evenly spaced, and always the last. One near an
 * edge moves in rather than being cut off.
 */
function XLabels({
  labels, centre, left, width, y, palette,
}: {
  labels: string[];
  centre: (i: number) => number;
  left: number;
  width: number;
  y: number;
  palette: Palette;
}) {
  const last = labels.length - 1;
  const placed = (step: number) =>
    labels
      .map((label, i) => {
        const half = (label.length * CHAR) / 2;
        return { label, i, half, x: Math.max(left + half, Math.min(width - half, centre(i))) };
      })
      .filter(({ i }) => (last - i) % step === 0);
  const fits = (shown: ReturnType<typeof placed>) =>
    shown.every((l, i) => i === 0 || l.x - l.half - (shown[i - 1].x + shown[i - 1].half) >= 10);

  let step = 1;
  while (!fits(placed(step))) step++;
  return (
    <>
      {placed(step).map(({ label, i, x }) => (
        <text key={i} x={x} y={y} textAnchor="middle" fill={palette.textMuted} style={textStyle}>
          {label}
        </text>
      ))}
    </>
  );
}

const CARDS_HEIGHT = 178;
const TIP_HEIGHT = 24;

/**
 * Cards in each bar of the period. The box above names one of them: the one tapped
 * or under the mouse, or else the biggest.
 */
export function CardsChart({ width, unit, kind, bars, accessibilityLabel }: CardsChartProps) {
  const palette = useTheme();
  const colours = statsColours(palette);
  const [picked, setPicked] = useState<number | null>(null);

  const byDay = unit === "day";
  const counts = bars.map((b) => b.count);
  const most = Math.max(...counts);
  const top = Math.max(1, most, byDay ? DAILY_QUOTA * 1.25 : 0);
  const base = CARDS_HEIGHT - LABELS;
  const y = (count: number) => base - (count / top) * (base - TIP_HEIGHT - 14);
  const { bar, centre } = slots(bars.length, AXIS, width);
  const slot = (width - AXIS) / bars.length;

  const chosen = picked ?? (most > 0 ? counts.lastIndexOf(most) : null);
  const line = bars.flatMap((b, i) => (b.blank ? [] : [`${centre(i)},${y(b.count)}`]));

  return (
    <svg
      role="img"
      aria-label={accessibilityLabel}
      width={width}
      height={CARDS_HEIGHT}
      viewBox={`0 0 ${width} ${CARDS_HEIGHT}`}
      style={{ display: "block" }}
    >
      <Grid
        ticks={axisTicks(top)}
        y={y}
        width={width}
        palette={palette}
        quota={byDay ? colours.quotaLine : undefined}
      />
      {kind === "bars" &&
        bars.map((b, i) =>
          b.count > 0 && (
            <path
              key={i}
              d={barPath(centre(i) - bar / 2, base, bar, base - y(b.count))}
              fill={byDay && b.count < DAILY_QUOTA ? colours.under : palette.drill}
            />
          ),
        )}
      {kind === "line" && (
        <polyline
          points={line.join(" ")}
          fill="none"
          stroke={palette.drill}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
      {bars.map((b, i) =>
        b.frozen && (
          <circle
            key={i}
            cx={centre(i)}
            cy={y(b.count) - 6}
            r={3.5}
            fill={palette.surface}
            stroke={palette.accent}
            strokeWidth={1.5}
          />
        ),
      )}
      <XLabels
        labels={bars.map((b) => b.label)}
        centre={centre}
        left={AXIS}
        width={width}
        y={CARDS_HEIGHT - 4}
        palette={palette}
      />
      {chosen !== null && (
        <Tip
          text={`${bars[chosen].name} · ${counts[chosen].toLocaleString("en-GB")}`}
          x={centre(chosen)}
          y={y(counts[chosen]) - (bars[chosen].frozen ? 11 : 0)}
          dot={kind === "line" ? y(counts[chosen]) : null}
          width={width}
          palette={palette}
        />
      )}
      {bars.map((_, i) => (
        <rect
          key={i}
          x={AXIS + slot * i}
          y={0}
          width={slot}
          height={CARDS_HEIGHT}
          fill="transparent"
          onClick={() => setPicked(i)}
          // A finger also enters and leaves, which would undo its own tap.
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setPicked(i); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") setPicked(null); }}
        />
      ))}
    </svg>
  );
}

/** A box at the top of the chart, joined to a bar or point. */
function Tip({
  text, x, y, dot, width, palette,
}: {
  text: string;
  x: number;
  y: number;
  /** The height of the point on the line, if there is one to mark. */
  dot: number | null;
  width: number;
  palette: Palette;
}) {
  const boxWidth = text.length * 6.3 + 16;
  const left = Math.max(0.5, Math.min(width - boxWidth - 0.5, x - boxWidth / 2));
  return (
    <g>
      <line x1={x} x2={x} y1={TIP_HEIGHT} y2={y - 2} stroke={palette.textMuted} />
      <rect
        x={left}
        y={0.5}
        width={boxWidth}
        height={TIP_HEIGHT}
        rx={6}
        fill={palette.surfacePressed}
        stroke={palette.border}
      />
      <text
        x={left + boxWidth / 2}
        y={16.5}
        textAnchor="middle"
        fill={palette.textStrong}
        style={{ ...textStyle, fontWeight: 600 }}
      >
        {text}
      </text>
      {dot !== null && (
        <circle cx={x} cy={dot} r={4.5} fill={palette.drill} stroke={palette.surface} strokeWidth={2} />
      )}
    </g>
  );
}

const DECKS_HEIGHT = 160;

/** Each bar of the period split by deck. */
export function DecksChart({ width, labels, series, accessibilityLabel }: DecksChartProps) {
  const palette = useTheme();
  const totals = labels.map((_, i) => series.reduce((sum, s) => sum + s.counts[i], 0));
  const top = Math.max(1, ...totals);
  const base = DECKS_HEIGHT - LABELS;
  const y = (count: number) => base - (count / top) * (base - 8);
  const { bar, centre } = slots(labels.length, AXIS, width);

  const stack = (i: number) => {
    const parts = series.filter((s) => s.counts[i] > 0);
    let below = 0;
    return parts.map((s, n) => {
      const bottom = y(below) - (n > 0 ? GAP : 0);
      below += s.counts[i];
      return (
        <path
          key={s.colour}
          // A deck too small to leave a gap under still shows.
          d={barPath(centre(i) - bar / 2, bottom, bar, Math.max(1, bottom - y(below)), n === parts.length - 1)}
          fill={s.colour}
        />
      );
    });
  };

  return (
    <svg
      role="img"
      aria-label={accessibilityLabel}
      width={width}
      height={DECKS_HEIGHT}
      viewBox={`0 0 ${width} ${DECKS_HEIGHT}`}
      style={{ display: "block" }}
    >
      <Grid ticks={axisTicks(top)} y={y} width={width} palette={palette} />
      {labels.map((_, i) => <g key={i}>{stack(i)}</g>)}
      <XLabels
        labels={labels}
        centre={centre}
        left={AXIS}
        width={width}
        y={DECKS_HEIGHT - 4}
        palette={palette}
      />
    </svg>
  );
}

const WEEKDAY_HEIGHT = 112;

/** An average for each day of the week, with its value on the bar. */
export function WeekdayChart({ width, days, accessibilityLabel }: WeekdayChartProps) {
  const palette = useTheme();
  const top = Math.max(1, ...days.map((d) => d.average ?? 0));
  const base = WEEKDAY_HEIGHT - LABELS;
  const slot = width / days.length;
  const bar = Math.min(48, slot * 0.57);
  return (
    <svg
      role="img"
      aria-label={accessibilityLabel}
      width={width}
      height={WEEKDAY_HEIGHT}
      viewBox={`0 0 ${width} ${WEEKDAY_HEIGHT}`}
      style={{ display: "block" }}
    >
      <line x1={0} x2={width} y1={base} y2={base} stroke={palette.border} />
      {days.map(({ label, average }, i) => {
        const x = slot * (i + 0.5);
        const height = ((average ?? 0) / top) * (base - 20);
        return (
          <g key={label}>
            {height > 0 && <path d={barPath(x - bar / 2, base, bar, height)} fill={palette.drill} />}
            {average !== null && (
              <text x={x} y={base - height - 5} textAnchor="middle" fill={palette.text} style={textStyle}>
                {average}
              </text>
            )}
            <text x={x} y={WEEKDAY_HEIGHT - 4} textAnchor="middle" fill={palette.textMuted} style={textStyle}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Room for the letters of the days, and for the names of the months. */
const DAY_LETTERS = 18;
const MONTHS = 16;

const monthOf = (day: string) =>
  new Date(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, 1)
    .toLocaleDateString("en-GB", { month: "short" });

/** A column a week, a row a day, coloured by how many cards. */
export function CalendarChart({ width, weeks, accessibilityLabel }: CalendarChartProps) {
  const palette = useTheme();
  const { calendar } = statsColours(palette);
  // Not so large on a wide page that it outweighs everything else.
  const pitch = Math.min(18, (width - DAY_LETTERS + GAP) / weeks.length);
  const cell = pitch - GAP;
  const height = MONTHS + pitch * 7 - GAP;
  const x = (week: number) => DAY_LETTERS + week * pitch;
  const y = (day: number) => MONTHS + day * pitch;

  // Named over the first week that starts in it. The first column may be a month's last
  // week, whose name the next one would run into.
  const months = weeks
    .map(([monday], i) => ({ i, name: monthOf(monday.day) }))
    .filter(({ name, i }) => i === 0 || name !== monthOf(weeks[i - 1][0].day))
    .filter(({ i }, n, all) => n > 0 || all.length < 2 || (all[1].i - i) * pitch >= 26);

  return (
    <svg
      role="img"
      aria-label={accessibilityLabel}
      width={DAY_LETTERS + pitch * weeks.length - GAP}
      height={height}
      style={{ display: "block" }}
    >
      {months.map(({ i, name }) => (
        <text key={i} x={x(i)} y={10} fill={palette.textMuted} style={textStyle}>{name}</text>
      ))}
      {["M", "", "W", "", "F", "", "S"].map((letter, i) => (
        <text key={i} x={0} y={y(i) + cell / 2 + 4} fill={palette.textMuted} style={textStyle}>
          {letter}
        </text>
      ))}
      {weeks.map((week, w) =>
        week.map((d, i) => (
          <rect key={d.day} x={x(w)} y={y(i)} width={cell} height={cell} rx={2} fill={calendar[d.level]}>
            <title>{cellTitle(d)}</title>
          </rect>
        )),
      )}
    </svg>
  );
}

function cellTitle({ day, count, level }: CalendarDay): string {
  const [year, month, date] = day.split("-").map(Number);
  const name = new Date(year, month - 1, date).toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short",
  });
  return `${name} · ${count}${level === "frozen" ? " · freeze" : ""}`;
}
