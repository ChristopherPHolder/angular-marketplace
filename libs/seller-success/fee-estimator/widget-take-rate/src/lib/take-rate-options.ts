/** What a market can choose about this widget. */
export interface TakeRateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TAKE_RATE_DEFAULTS: TakeRateOptions = {
  title: 'Fees by category',
  count: 8,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTakeRateOptions(
  options: Partial<TakeRateOptions> = {},
): TakeRateOptions {
  const chosen = { ...TAKE_RATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
