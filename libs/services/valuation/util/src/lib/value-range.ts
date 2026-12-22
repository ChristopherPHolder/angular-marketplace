/** What similar things cost: half of them are between `low` and `high`. */
export interface ValueRange {
  readonly low: number;
  readonly middle: number;
  readonly high: number;
  /** How many we looked at. */
  readonly count: number;
}

/** In what shape something is, from the best to the worst. */
export const CONDITIONS = [
  { value: 'like-new', label: 'Like new' },
  { value: 'good', label: 'Good' },
  { value: 'used', label: 'Used' },
  { value: 'needs-work', label: 'Needs work' },
] as const;

export type Condition = (typeof CONDITIONS)[number]['value'];

/** Fewer than this say nothing about the next one. */
const ENOUGH = 3;
/** In percent, for somebody who doesn't want to wait. */
const SOONER = 8;
/** In percent of the low price, for what somebody has to repair first. */
const REPAIRS = 30;

/**
 * The quarter, the middle and three quarters of what similar things cost, so
 * a single one with a dream price changes nothing. `undefined` when there are
 * too few to say anything.
 */
export function valueRange(prices: readonly number[]): ValueRange | undefined {
  if (prices.length < ENOUGH) return undefined;
  const sorted = prices.toSorted((one, other) => one - other);
  return {
    low: Math.round(shareOf(sorted, 0.25)),
    middle: Math.round(shareOf(sorted, 0.5)),
    high: Math.round(shareOf(sorted, 0.75)),
    count: prices.length,
  };
}

/** What we would ask for it, as a price people write on a sign. */
export function priceToAsk(
  { low, middle, high }: ValueRange,
  condition: Condition,
  isUrgent = false,
): number {
  const usual = {
    'like-new': high,
    good: middle,
    used: (low + middle) / 2,
    'needs-work': low * (1 - REPAIRS / 100),
  }[condition];
  return rounded(isUrgent ? usual * (1 - SOONER / 100) : usual);
}

/** Between two of them, it takes the way in between. */
function shareOf(sorted: readonly number[], share: number): number {
  const position = (sorted.length - 1) * share;
  const before = sorted[Math.floor(position)];
  const after = sorted[Math.ceil(position)];
  return before + (after - before) * (position % 1);
}

/** To two digits, and fives after that: 1,234 is 1,250, and 87 stays 87. */
function rounded(price: number): number {
  const digits = Math.floor(Math.log10(Math.max(1, price)));
  const step = Math.max(1, 5 * 10 ** (digits - 2));
  return Math.round(price / step) * step;
}
