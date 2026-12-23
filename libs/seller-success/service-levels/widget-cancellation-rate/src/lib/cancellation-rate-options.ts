/** What a market can choose about this widget. */
export interface CancellationRateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CANCELLATION_RATE_DEFAULTS: CancellationRateOptions = {
  title: 'Orders by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCancellationRateOptions(
  options: Partial<CancellationRateOptions> = {},
): CancellationRateOptions {
  const chosen = { ...CANCELLATION_RATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
