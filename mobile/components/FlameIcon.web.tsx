/** The streak mark, filled in when `lit`. Inline SVG, like ChevronsIcon. */
export function FlameIcon({
  size = 18,
  color,
  lit = false,
}: {
  size?: number;
  color: string;
  lit?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"
        fill={lit ? color : "none"}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
