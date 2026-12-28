import { useTheme, MONO_FONT, UI_FONT } from "../lib/theme";

const SIZE = 124;
const STROKE = 10;
const CENTRE = SIZE / 2;
const RADIUS = CENTRE - STROKE;
const LENGTH = 2 * Math.PI * RADIUS;

/** Today's cards against the quota. The count may pass the total; the ring stops full. */
export function ProgressRing({ count, total }: { count: number; total: number }) {
  const palette = useTheme();
  const done = Math.min(count / total, 1);
  return (
    <svg
      role="img"
      aria-label={`${count} of ${total} cards done today`}
      width={SIZE}
      height={SIZE}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      style={{ flexShrink: 0 }}
    >
      <circle cx={CENTRE} cy={CENTRE} r={RADIUS} fill="none" stroke={palette.border} strokeWidth={STROKE} />
      {/* A round cap would draw a dot at zero. */}
      {done > 0 && (
        <circle
          cx={CENTRE}
          cy={CENTRE}
          r={RADIUS}
          fill="none"
          stroke={palette.drill}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={`${done * LENGTH} ${LENGTH}`}
          transform={`rotate(-90 ${CENTRE} ${CENTRE})`}
        />
      )}
      <text x={CENTRE} y={CENTRE - 2} textAnchor="middle" fill={palette.textStrong} fontFamily={MONO_FONT} fontSize={18} fontWeight={700}>
        {count}/{total}
      </text>
      <text x={CENTRE} y={CENTRE + 18} textAnchor="middle" fill={palette.textMuted} fontFamily={UI_FONT} fontSize={12}>
        cards
      </text>
    </svg>
  );
}
