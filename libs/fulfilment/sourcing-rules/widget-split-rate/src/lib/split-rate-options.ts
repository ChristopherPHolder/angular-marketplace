/** What a market can choose about this widget. */
export interface SplitRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPLIT_RATE_DEFAULTS: SplitRateOptions = {
  title: 'Sourcing rules on',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSplitRateOptions(
  options: Partial<SplitRateOptions> = {},
): SplitRateOptions {
  return { ...SPLIT_RATE_DEFAULTS, ...options };
}
