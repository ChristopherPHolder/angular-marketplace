/**
 * Told apart by people with every kind of color vision, in this order.
 * A theme changes them with `--chart-1` to `--chart-8`.
 */
const DEFAULTS: readonly string[] = [
  '#257de0, #338ced',
  '#f47230, #e76624',
  '#00b894, #00a888',
  '#f2a600, #d28e05',
  '#ee7fac, #e24d8b',
  '#008a17, #0aac23',
  '#6a4ce2, #9887ef',
  '#ec4647, #eb6263',
];

export const MOST_COLORS = DEFAULTS.length;

/** What stands alone has the color of the market, unless its theme says otherwise. */
const ALONE = 'var(--chart-1, var(--color-primary))';

/**
 * The color that belongs to one of `count` series. It never repeats: a ninth is gray.
 * Only next to others does it have to be told apart from them.
 */
export function chartColor(index: number, count = MOST_COLORS): string {
  if (count === 1) return ALONE;
  const pair = DEFAULTS[index];
  return pair
    ? `var(--chart-${index + 1}, light-dark(${pair}))`
    : 'var(--color-text-muted)';
}

/** From nearly nothing to the full color, for how much of something there is. */
export function shade(share: number, color = ALONE): string {
  const part = Math.round(8 + Math.min(1, Math.max(0, share)) * 92);
  return `color-mix(in oklab, ${color} ${part}%, var(--color-surface))`;
}

/** Light enough to write on. */
export function tint(color: string): string {
  return `color-mix(in oklab, ${color} 28%, var(--color-surface))`;
}
