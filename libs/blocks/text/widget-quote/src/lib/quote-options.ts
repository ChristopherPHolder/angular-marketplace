/** What a market can choose about this widget. */
export interface QuoteOptions {
  readonly quote: string;
  readonly author: string;
  readonly about: string;
  readonly picture: string;
}

export const QUOTE_DEFAULTS: QuoteOptions = {
  quote: 'Good things deserve a second look.',
  author: '',
  about: '',
  picture: '',
};

/** Fills the gaps. */
export function readQuoteOptions(
  options: Partial<QuoteOptions> = {},
): QuoteOptions {
  return { ...QUOTE_DEFAULTS, ...options };
}
