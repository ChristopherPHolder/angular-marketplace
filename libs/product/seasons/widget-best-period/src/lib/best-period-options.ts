/** What a market can choose about this widget. */
export interface BestPeriodOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_PERIOD_DEFAULTS: BestPeriodOptions = {
  title: 'When to buy',
  attribute: 'buying-months',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBestPeriodOptions(
  options: Partial<BestPeriodOptions> = {},
): BestPeriodOptions {
  return { ...BEST_PERIOD_DEFAULTS, ...options };
}
