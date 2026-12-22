/** One level, and what it means. */
export interface PriceRatingLevel {
  readonly name: string;
  readonly text: string;
  readonly from: number;
}

/** What a market can choose about this widget. */
export interface PriceRatingOptions {
  readonly title: string;
  readonly levels: readonly PriceRatingLevel[];
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_RATING_DEFAULTS: PriceRatingOptions = {
  title: 'How good is this price?',
  levels: [
    {
      name: 'Very good price',
      text: 'Well below what others ask for something like it',
      from: 0,
    },
    {
      name: 'Good price',
      text: 'A little less than others ask',
      from: 85,
    },
    {
      name: 'Fair price',
      text: 'About what others ask',
      from: 95,
    },
    {
      name: 'High price',
      text: 'More than others ask. There may be a good reason for it',
      from: 108,
    },
  ],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readPriceRatingOptions(
  options: Partial<PriceRatingOptions> = {},
): PriceRatingOptions {
  return { ...PRICE_RATING_DEFAULTS, ...options };
}
