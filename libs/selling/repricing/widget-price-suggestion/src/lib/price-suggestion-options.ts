/** What a market can choose about this widget. */
export interface PriceSuggestionOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_SUGGESTION_DEFAULTS: PriceSuggestionOptions = {
  title: 'A better price',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPriceSuggestionOptions(
  options: Partial<PriceSuggestionOptions> = {},
): PriceSuggestionOptions {
  return { ...PRICE_SUGGESTION_DEFAULTS, ...options };
}
