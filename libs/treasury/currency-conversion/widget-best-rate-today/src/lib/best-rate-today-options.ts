/** What a market can choose about this widget. */
export interface BestRateTodayOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_RATE_TODAY_DEFAULTS: BestRateTodayOptions = {
  title: 'Latest conversion',
  link: 'Open latest conversion',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBestRateTodayOptions(
  options: Partial<BestRateTodayOptions> = {},
): BestRateTodayOptions {
  return { ...BEST_RATE_TODAY_DEFAULTS, ...options };
}
