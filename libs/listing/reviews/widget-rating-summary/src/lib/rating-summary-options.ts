/** What a market can choose about this widget. */
export interface RatingSummaryOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RATING_SUMMARY_DEFAULTS: RatingSummaryOptions = {
  title: 'What buyers say',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readRatingSummaryOptions(
  options: Partial<RatingSummaryOptions> = {},
): RatingSummaryOptions {
  return { ...RATING_SUMMARY_DEFAULTS, ...options };
}
