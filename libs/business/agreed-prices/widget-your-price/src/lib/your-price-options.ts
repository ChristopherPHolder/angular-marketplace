/** What a market can choose about this widget. */
export interface YourPriceOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const YOUR_PRICE_DEFAULTS: YourPriceOptions = {
  title: 'Your agreed price',
  attribute: 'agreed-prices',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readYourPriceOptions(
  options: Partial<YourPriceOptions> = {},
): YourPriceOptions {
  return { ...YOUR_PRICE_DEFAULTS, ...options };
}
