/** What a market can choose about this widget. */
export interface ErrorRateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ERROR_RATE_DEFAULTS: ErrorRateOptions = {
  title: 'Slowest requests',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readErrorRateOptions(
  options: Partial<ErrorRateOptions> = {},
): ErrorRateOptions {
  const chosen = { ...ERROR_RATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
