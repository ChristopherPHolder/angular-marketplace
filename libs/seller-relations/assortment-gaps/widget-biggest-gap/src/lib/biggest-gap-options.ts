/** What a market can choose about this widget. */
export interface BiggestGapOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BIGGEST_GAP_DEFAULTS: BiggestGapOptions = {
  title: 'Biggest gaps',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBiggestGapOptions(
  options: Partial<BiggestGapOptions> = {},
): BiggestGapOptions {
  const chosen = { ...BIGGEST_GAP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
