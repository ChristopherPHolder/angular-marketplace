/** Something people write about, and how to recognize it. */
export interface RatingSummaryTopic {
  readonly name: string;
  readonly words: readonly string[];
}

/** What a market can choose about this widget. */
export interface RatingSummaryOptions {
  readonly title: string;
  readonly topics: readonly RatingSummaryTopic[];
  readonly whenEmpty: 'hide' | 'say';
}

export const RATING_SUMMARY_DEFAULTS: RatingSummaryOptions = {
  title: 'What buyers say',
  topics: [
    {
      name: 'Quality',
      words: ['quality', 'solid', 'broke', 'material'],
    },
    {
      name: 'Delivery',
      words: ['deliver', 'parcel', 'packed', 'arrived'],
    },
    {
      name: 'Price',
      words: ['price', 'cheap', 'expensive', 'worth'],
    },
  ],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readRatingSummaryOptions(
  options: Partial<RatingSummaryOptions> = {},
): RatingSummaryOptions {
  return { ...RATING_SUMMARY_DEFAULTS, ...options };
}
