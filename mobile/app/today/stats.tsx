import { useMemo, useState, type ReactNode } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Stack, router } from "expo-router";
import { makeDailyStyles } from "../../components/dailyStyles";
import { CalendarChart, CardsChart, DecksChart, WeekdayChart } from "../../components/StatsCharts";
import { statsColours, type StatsColours } from "../../components/statsColours";
import { DAILY_QUOTA, MAX_ACTIVE, type DayLog } from "../../lib/daily";
import { useManifest } from "../../lib/manifest";
import {
  bucketsFor, calendar, CALENDAR_WEEKS, cardStanding, countsIn, dayTime, deckLines, deckSeries,
  firstDrilled, frozenDays, overview, PERIODS, periodTotal, titleOf, weekdays,
  type Bucket, type Buckets, type DeckData, type DeckLine, type Overview, type Period, type Unit,
} from "../../lib/stats";
import { useTheme, MONO_FONT, type Palette } from "../../lib/theme";
import { useDayLog } from "../../lib/useDayLog";
import { useDeckData } from "../../lib/useDeckData";
import { useStoredChoice } from "../../lib/useStoredChoice";

const CHARTS = ["bars", "line"] as const;

const PERIOD_NAMES: Record<Period, string> = {
  "30d": "30 days", "12w": "12 weeks", year: "Year", all: "All",
};

const WEEKDAYS = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
];

/** Decks listed before "Show all". */
const LISTED = 5;

/** What has been drilled, and how the decks stand. It only reads. */
export default function Stats() {
  const palette = useTheme();
  const daily = useMemo(() => makeDailyStyles(palette), [palette]);
  const styles = useMemo(() => makeStyles(palette), [palette]);
  const day = useDayLog();
  const data = useDeckData(day);
  const [period, setPeriod] = useStoredChoice("stats:period", PERIODS);
  const [chart, setChart] = useStoredChoice("stats:chart", CHARTS);
  const [width, setWidth] = useState(0);

  if (!day || !data || !period || !chart) return <View style={daily.root} />;

  const { log, now } = day;
  const totals = overview(log, now);
  const firstDay = firstDrilled(log, now);

  return (
    <View style={daily.root}>
      <Stack.Screen options={{ title: "Stats" }} />
      <ScrollView contentContainerStyle={[daily.body, styles.body]}>
        <View style={styles.head}>
          <View style={styles.titles}>
            <Pressable onPress={toToday} style={styles.back} role="link" accessibilityLabel="Back to Today">
              <Text style={daily.link}>‹ Today</Text>
            </Pressable>
            <Text style={styles.title} role="heading" aria-level={1}>Stats</Text>
          </View>
          {firstDay && (
            <Text style={styles.since}>
              Drilling since{"\n"}
              <Text style={styles.sinceDay}>{fullDate(firstDay)}</Text>
            </Text>
          )}
        </View>

        {totals && firstDay ? (
          <View style={styles.cards} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
            {width > 0 && (
              <Sections
                log={log}
                now={now}
                firstDay={firstDay}
                totals={totals}
                data={data}
                period={period}
                onPeriod={setPeriod}
                chart={chart}
                onChart={setChart}
                width={width}
                palette={palette}
                styles={styles}
              />
            )}
          </View>
        ) : (
          <View style={[styles.card, styles.empty]}>
            <Text style={styles.emptyTitle}>Nothing to show yet</Text>
            <Text style={daily.hint}>
              Drill your first cards and your streak, your days and your decks appear here.
            </Text>
            <Pressable onPress={toToday} style={styles.emptyLink} role="link">
              <Text style={daily.link}>Go to Today ›</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const toToday = () => router.dismissTo("/today" as never);

type Styles = ReturnType<typeof makeStyles>;

function Sections({
  log, now, firstDay, totals, data, period, onPeriod, chart, onChart, width, palette, styles,
}: {
  log: DayLog;
  now: number;
  firstDay: string;
  totals: Overview;
  data: DeckData;
  period: Period;
  onPeriod: (next: Period) => void;
  chart: (typeof CHARTS)[number];
  onChart: (next: (typeof CHARTS)[number]) => void;
  /** Of a card, its border included. */
  width: number;
  palette: Palette;
  styles: Styles;
}) {
  const { ready } = useManifest();
  const colours = statsColours(palette);
  const frozen = useMemo(() => frozenDays(log, now), [log, now]);
  const span = useMemo(() => bucketsFor(period, firstDay, now), [period, firstDay, now]);
  const inner = width - 2 * CARD_PADDING - 2;

  return (
    <>
      <Tiles totals={totals} now={now} wide={width >= 600} styles={styles} />

      <Switch
        label="Period"
        value={period}
        options={PERIODS.map((value) => ({ value, name: PERIOD_NAMES[value] }))}
        onChange={onPeriod}
        styles={styles}
      />

      <CardsCard
        // A bar picked in one period means nothing in the next.
        key={period}
        log={log}
        span={span}
        period={period}
        firstDay={firstDay}
        frozen={frozen}
        chart={chart}
        onChart={onChart}
        width={inner}
        colours={colours}
        palette={palette}
        styles={styles}
      />

      <Card title={`Last ${CALENDAR_WEEKS} weeks`} styles={styles}>
        <CalendarChart
          width={inner}
          weeks={calendar(log, frozen, now)}
          accessibilityLabel={`Cards drilled each day for the last ${CALENDAR_WEEKS} weeks`}
        />
        <View style={styles.legend}>
          <Key colour={colours.calendar.none} label="None" styles={styles} />
          <Key colour={colours.calendar.under} label={`Under ${DAILY_QUOTA}`} styles={styles} />
          <Key colour={colours.calendar.hit} label={`${DAILY_QUOTA}+`} styles={styles} />
          <Key colour={colours.calendar.double} label={`${2 * DAILY_QUOTA}+`} styles={styles} />
          <Key colour={colours.calendar.frozen} label="Freeze" styles={styles} />
        </View>
      </Card>

      <DecksCard
        log={log}
        data={data}
        span={span}
        period={period}
        width={inner}
        colours={colours}
        styles={styles}
      />

      <WeekdaysCard
        log={log}
        from={span.buckets[0].from}
        firstDay={firstDay}
        now={now}
        width={inner}
        styles={styles}
      />

      {/* Until then a private deck's size only looks unknown. */}
      {ready && <StandingCard data={data} colours={colours} styles={styles} />}

      <DeckList lines={deckLines(data, now)} colours={colours} styles={styles} />
    </>
  );
}

function Tiles({
  totals, now, wide, styles,
}: {
  totals: Overview;
  now: number;
  wide: boolean;
  styles: Styles;
}) {
  const { total, streak, longest, daysHit, daysDrilled, average, best } = totals;
  const tiles = [
    { value: total, label: total === 1 ? "card drilled" : "cards drilled", note: "all time" },
    { value: streak, label: "day streak", note: `longest ${longest}` },
    {
      value: daysHit,
      label: `${daysHit === 1 ? "day" : "days"} hit ${DAILY_QUOTA}`,
      note: `of ${plural(daysDrilled, "day")} drilled`,
    },
    {
      value: average,
      label: "cards a day",
      note: `best ${number(best.count)} on ${shortDate(best.day, now)}`,
    },
  ];
  return (
    <View style={styles.tiles}>
      {tiles.map(({ value, label, note }) => (
        <View key={note} style={[styles.tile, wide && styles.tileWide]}>
          <Text style={styles.tileValue}>{number(value)}</Text>
          <Text style={styles.tileLabel}>{label}</Text>
          <Text style={styles.note}>{note}</Text>
        </View>
      ))}
    </View>
  );
}

function CardsCard({
  log, span, period, firstDay, frozen, chart, onChart, width, colours, palette, styles,
}: {
  log: DayLog;
  span: Buckets;
  period: Period;
  firstDay: string;
  frozen: Set<string>;
  chart: (typeof CHARTS)[number];
  onChart: (next: (typeof CHARTS)[number]) => void;
  width: number;
  colours: StatsColours;
  palette: Palette;
  styles: Styles;
}) {
  const { unit, buckets } = span;
  const byDay = unit === "day";
  const counts = countsIn(log, buckets);
  const labels = axisLabels(span);
  const { cards, average } = periodTotal(log, buckets);
  const bars = buckets.map((bucket, i) => ({
    count: counts[i],
    label: labels[i],
    name: bucketName(bucket, unit),
    frozen: byDay && frozen.has(bucket.from),
    blank: bucket.to < firstDay || (i === buckets.length - 1 && counts[i] === 0),
  }));
  const during = period === "all" ? `since ${fullDate(firstDay)}` : `in ${spanText(period)}`;
  const summary = cards
    ? `${plural(cards, "card")} ${during}. ${number(average)} a day on the days you drilled.`
    : `No cards ${during}.`;

  return (
    <Card
      title={`Cards per ${unit}`}
      right={
        <Switch
          label="Chart type"
          small
          value={chart}
          options={[{ value: "bars", name: "Bars" }, { value: "line", name: "Line" }]}
          onChange={onChart}
          styles={styles}
        />
      }
      styles={styles}
    >
      <CardsChart
        width={width}
        unit={unit}
        kind={chart}
        bars={bars}
        accessibilityLabel={`Cards drilled each ${unit}. ${summary}`}
      />
      {byDay && (
        <View style={styles.legend}>
          {chart === "bars" && (
            <>
              <Key colour={palette.drill} label={`Hit ${DAILY_QUOTA}`} styles={styles} />
              <Key colour={colours.under} label={`Under ${DAILY_QUOTA}`} styles={styles} />
            </>
          )}
          {bars.some((b) => b.frozen) && <Key ring colour={palette.accent} label="Freeze" styles={styles} />}
          <Text style={styles.note}>Dashed line is the quota</Text>
        </View>
      )}
      <Text style={styles.sentence}>{summary}</Text>
    </Card>
  );
}

function DecksCard({
  log, data, span, period, width, colours, styles,
}: {
  log: DayLog;
  data: DeckData;
  span: Buckets;
  period: Period;
  width: number;
  colours: StatsColours;
  styles: Styles;
}) {
  const { history, plan, titles, sources } = data;
  // A synced plan is not checked against the limit.
  const active = plan.active.slice(0, MAX_ACTIVE);
  const series = deckSeries(history, active, span.buckets)
    .map((s, i) => ({
      ...s,
      colour: s.id === null ? colours.otherDecks : colours.decks[i],
      title: s.id === null ? "Other decks" : titleOf(s.id, sources, titles),
    }))
    .filter((s) => s.cards > 0);
  const split = series.reduce((sum, s) => sum + s.cards, 0);
  const missing = periodTotal(log, span.buckets).cards - split;
  const others = series.filter((s) => s.id === null);

  return (
    <Card title="What you drilled" right={<Text style={styles.note}>{spanText(period)}</Text>} styles={styles}>
      {series.length === 0 ? (
        <Text style={styles.sentence}>No decks recorded in this period.</Text>
      ) : (
        <>
          <DecksChart
            width={width}
            labels={axisLabels(span)}
            series={[...others, ...series.filter((s) => s.id !== null)]}
            accessibilityLabel={
              `Cards drilled each ${span.unit}, split by deck. ` +
              series.map((s) => `${s.title} ${percent(s.share)}`).join(", ")
            }
          />
          <View style={styles.rows}>
            {series.map((s) => (
              <View key={s.id ?? "others"} style={styles.row}>
                <View style={[styles.swatch, { backgroundColor: s.colour }]} />
                <Text style={styles.rowTitle} numberOfLines={1}>{s.title}</Text>
                <Text style={styles.rowCards}>{number(s.cards)}</Text>
                <Text style={styles.rowPercent}>{percent(s.share)}</Text>
              </View>
            ))}
          </View>
        </>
      )}
      {missing > 0 && (
        <Text style={styles.note}>
          {plural(missing, "more card")} {missing === 1 ? "has" : "have"} no deck recorded.
        </Text>
      )}
    </Card>
  );
}

function WeekdaysCard({
  log, from, firstDay, now, width, styles,
}: {
  log: DayLog;
  from: string;
  firstDay: string;
  now: number;
  width: number;
  styles: Styles;
}) {
  const { averages, extremes } = weekdays(log, from, firstDay, now);
  const days = WEEKDAYS.map((name, i) => ({ label: name.slice(0, 3), average: averages[i] }));
  const known = days.filter((d) => d.average !== null);
  return (
    <Card title="By day of the week" right={<Text style={styles.note}>average</Text>} styles={styles}>
      <WeekdayChart
        width={width}
        days={days}
        accessibilityLabel={
          `Average cards by day of the week. ${known.map((d) => `${d.label} ${d.average}`).join(", ")}`
        }
      />
      {extremes && (
        <Text style={styles.sentence}>
          {WEEKDAYS[extremes.biggest]}s are your biggest day, {WEEKDAYS[extremes.lightest]}s your
          lightest.
        </Text>
      )}
    </Card>
  );
}

function StandingCard({
  data, colours, styles,
}: {
  data: DeckData;
  colours: StatsColours;
  styles: Styles;
}) {
  const { easy, medium, hard, unseen, decks, unknown } = cardStanding(data);
  if (decks + unknown === 0) return null;
  const parts = [
    { label: "Easy", cards: easy, colour: colours.standing.easy },
    { label: "Medium", cards: medium, colour: colours.standing.medium },
    { label: "Hard", cards: hard, colour: colours.standing.hard },
    { label: "Not seen", cards: unseen, colour: colours.standing.unseen },
  ];
  const leftOut = `${plural(unknown, "deck")} left out, because this device does not know how many cards ${unknown === 1 ? "it has" : "they have"}.`;
  return (
    <Card title="Where your cards stand" right={<Text style={styles.note}>now</Text>} styles={styles}>
      {decks > 0 && (
        <>
          <View
            style={styles.standing}
            role="img"
            accessibilityLabel={parts.map((p) => `${p.label} ${p.cards}`).join(", ")}
          >
            {parts.map(({ label, cards, colour }) =>
              cards > 0 && <View key={label} style={{ flex: cards, backgroundColor: colour }} />,
            )}
          </View>
          <View style={styles.standingKeys}>
            {parts.map(({ label, cards, colour }) => (
              <View key={label} style={styles.standingKey}>
                <Key colour={colour} label={label} styles={styles} />
                <Text style={styles.standingCards}>{number(cards)}</Text>
              </View>
            ))}
          </View>
        </>
      )}
      <Text style={styles.note}>
        {decks > 0 && `In the ${decks === 1 ? "deck" : `${decks} decks`} you have started or picked. `}
        {unknown > 0 && leftOut}
      </Text>
    </Card>
  );
}

const STATUS_NAMES = { active: "Active", graduated: "Graduated", paused: "Paused" };

function DeckList({
  lines, colours, styles,
}: {
  lines: DeckLine[];
  colours: StatsColours;
  styles: Styles;
}) {
  const [showAll, setShowAll] = useState(false);
  if (lines.length === 0) return null;
  return (
    <Card title="Decks" right={<Text style={styles.note}>cards · mastered</Text>} styles={styles}>
      <View style={styles.decks}>
        {(showAll ? lines : lines.slice(0, LISTED)).map((deck, i) => {
          const chip = deck.status === "paused" ? null : colours[deck.status];
          return (
            <View key={deck.id} style={[styles.deck, i > 0 && styles.divided]}>
              <View style={styles.deckName}>
                <Text style={styles.deckTitle} numberOfLines={1}>{deck.title}</Text>
                <Text style={[styles.chip, chip]}>{STATUS_NAMES[deck.status]}</Text>
              </View>
              <Text style={styles.deckCards}>{number(deck.cards)}</Text>
              <Text style={styles.deckPercent}>
                {deck.mastered === null ? "" : `${deck.mastered}%`}
              </Text>
            </View>
          );
        })}
        {lines.length > LISTED && (
          <Pressable onPress={() => setShowAll(!showAll)} style={[styles.showAll, styles.divided]} role="button">
            <Text style={styles.showAllText}>
              {showAll ? "Show fewer" : `Show all ${lines.length} decks ›`}
            </Text>
          </Pressable>
        )}
      </View>
    </Card>
  );
}

function Card({
  title, right, styles, children,
}: {
  title: string;
  right?: ReactNode;
  styles: Styles;
  children: ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHead}>
        <Text style={styles.cardTitle} role="heading" aria-level={2}>{title}</Text>
        {right}
      </View>
      {children}
    </View>
  );
}

/** A colour and what it stands for. */
function Key({
  colour, label, ring = false, styles,
}: {
  colour: string;
  label: string;
  ring?: boolean;
  styles: Styles;
}) {
  return (
    <View style={styles.key}>
      <View style={ring ? [styles.keyRing, { borderColor: colour }] : [styles.keyBox, { backgroundColor: colour }]} />
      <Text style={styles.note}>{label}</Text>
    </View>
  );
}

function Switch<T extends string>({
  label, value, options, onChange, small = false, styles,
}: {
  label: string;
  value: T;
  options: { value: T; name: string }[];
  onChange: (next: T) => void;
  small?: boolean;
  styles: Styles;
}) {
  return (
    <View style={[styles.switch, small && styles.switchSmall]} role="radiogroup" accessibilityLabel={label}>
      {options.map((option) => {
        const picked = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[small ? styles.optionSmall : styles.option, picked && styles.optionPicked]}
            role="radio"
            aria-checked={picked}
          >
            <Text style={[styles.optionText, small && styles.optionTextSmall, picked && styles.optionTextPicked]}>
              {option.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const number = (n: number) => n.toLocaleString("en-GB");
const plural = (n: number, noun: string) => `${number(n)} ${noun}${n === 1 ? "" : "s"}`;

function percent(share: number): string {
  const rounded = Math.round(share * 100);
  return rounded === 0 && share > 0 ? "<1%" : `${rounded}%`;
}

const format = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Date(dayTime(day)).toLocaleDateString("en-GB", options);

const dayMonth = (day: string) => format(day, { day: "numeric", month: "short" });
const fullDate = (day: string) => format(day, { day: "numeric", month: "short", year: "numeric" });

/** With the year only if it is not this one. */
const shortDate = (day: string, now: number) =>
  dayTime(day) < new Date(new Date(now).getFullYear(), 0, 1).getTime() ? fullDate(day) : dayMonth(day);

const spanText = (period: Period) =>
  period === "all" ? "all time" : period === "year" ? "12 months" : PERIOD_NAMES[period];

function bucketName({ from, to }: Bucket, unit: Unit): string {
  if (unit === "day") return format(from, { weekday: "short", day: "numeric", month: "short" });
  if (unit === "week") return from === to ? dayMonth(from) : `${dayMonth(from)} – ${dayMonth(to)}`;
  if (unit === "month") return format(from, { month: "short", year: "numeric" });
  return from.slice(0, 4);
}

/** What goes under each bar, if there is room for it. */
function axisLabels({ unit, buckets }: Buckets): string[] {
  const last = buckets.length - 1;
  return buckets.map(({ from }, i) => {
    if (unit === "year") return from.slice(0, 4);
    if (unit === "month") {
      // The year tells two Januaries apart.
      return buckets.length > 12
        ? format(from, { month: "short", year: "2-digit" })
        : format(from, { month: "short" });
    }
    if (i === last) return unit === "day" ? "Today" : "This week";
    return dayMonth(from);
  });
}

const CARD_PADDING = 14;

function makeStyles(p: Palette) {
  return StyleSheet.create({
    body: { gap: 14 },
    head: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 },
    titles: { alignItems: "flex-start" },
    back: { minHeight: 36, paddingRight: 16, justifyContent: "center" },
    title: { color: p.textStrong, fontSize: 28, fontWeight: "700" },
    since: { color: p.textMuted, fontSize: 13, lineHeight: 18, textAlign: "right" },
    sinceDay: { color: p.text },
    cards: { gap: 14 },
    tiles: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
    tile: {
      // Two to a row: less than half, so that the gap fits, and grown to fill it.
      flexBasis: "45%",
      flexGrow: 1,
      gap: 2,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 14,
      backgroundColor: p.surface,
    },
    tileWide: { flexBasis: "20%" },
    tileValue: { color: p.textStrong, fontSize: 24, fontWeight: "700", fontFamily: MONO_FONT },
    tileLabel: { color: p.text, fontSize: 13 },
    note: { color: p.textMuted, fontSize: 12, lineHeight: 16 },
    sentence: { color: p.text, fontSize: 13, lineHeight: 18 },
    switch: {
      flexDirection: "row",
      gap: 2,
      padding: 3,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 12,
      backgroundColor: p.surface,
    },
    switchSmall: { padding: 2, borderRadius: 9 },
    option: { flex: 1, alignItems: "center", paddingVertical: 9, borderRadius: 9 },
    optionSmall: { paddingVertical: 5, paddingHorizontal: 11, borderRadius: 7 },
    optionPicked: { backgroundColor: p.border },
    optionText: { color: p.textMuted, fontSize: 13 },
    optionTextSmall: { fontSize: 12 },
    optionTextPicked: { color: p.textStrong, fontWeight: "600" },
    card: {
      gap: 10,
      padding: CARD_PADDING,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 16,
      backgroundColor: p.surface,
    },
    cardHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
    cardTitle: {
      color: p.textMuted,
      fontSize: 13,
      fontWeight: "600",
      letterSpacing: 0.8,
      textTransform: "uppercase",
      flexShrink: 1,
    },
    legend: { flexDirection: "row", flexWrap: "wrap", columnGap: 14, rowGap: 4 },
    key: { flexDirection: "row", alignItems: "center", gap: 5 },
    keyBox: { width: 9, height: 9, borderRadius: 2 },
    keyRing: { width: 9, height: 9, borderRadius: 5, borderWidth: 1.5 },
    rows: { gap: 7 },
    row: { flexDirection: "row", alignItems: "center", gap: 8 },
    swatch: { width: 10, height: 10, borderRadius: 3 },
    rowTitle: { flex: 1, color: p.text, fontSize: 13 },
    rowCards: { color: p.textStrong, fontSize: 13, fontFamily: MONO_FONT },
    rowPercent: { width: 38, color: p.textMuted, fontSize: 13, fontFamily: MONO_FONT, textAlign: "right" },
    standing: { flexDirection: "row", gap: 2, height: 12, borderRadius: 6, overflow: "hidden" },
    standingKeys: { flexDirection: "row", justifyContent: "space-between" },
    standingKey: { gap: 1 },
    standingCards: { color: p.textStrong, fontSize: 14, fontFamily: MONO_FONT },
    decks: { marginBottom: -CARD_PADDING },
    deck: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 10 },
    divided: { borderTopWidth: 1, borderTopColor: p.border },
    deckName: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8 },
    deckTitle: { flexShrink: 1, color: p.textStrong, fontSize: 14, fontWeight: "600" },
    chip: {
      flexShrink: 0,
      paddingVertical: 1,
      paddingHorizontal: 7,
      borderWidth: 1,
      borderColor: p.border,
      borderRadius: 999,
      color: p.textMuted,
      fontSize: 11,
    },
    deckCards: { color: p.text, fontSize: 13, fontFamily: MONO_FONT },
    deckPercent: { width: 36, color: p.textMuted, fontSize: 13, fontFamily: MONO_FONT, textAlign: "right" },
    showAll: { minHeight: 44, justifyContent: "center" },
    showAllText: { color: p.accent, fontSize: 13 },
    empty: { gap: 8 },
    emptyTitle: { color: p.textStrong, fontSize: 16, fontWeight: "600" },
    emptyLink: { minHeight: 44, justifyContent: "center", alignSelf: "flex-start" },
  });
}
