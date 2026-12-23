/** What a market can choose about this widget. */
export interface LargeRefundsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LARGE_REFUNDS_DEFAULTS: LargeRefundsOptions = {
  title: 'Large refunds',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLargeRefundsOptions(
  options: Partial<LargeRefundsOptions> = {},
): LargeRefundsOptions {
  const chosen = { ...LARGE_REFUNDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
