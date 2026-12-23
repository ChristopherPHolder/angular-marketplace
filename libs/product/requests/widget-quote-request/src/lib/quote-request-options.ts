/** What a market can choose about this widget. */
export interface QuoteRequestOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUOTE_REQUEST_DEFAULTS: QuoteRequestOptions = {
  title: 'Ask for a quote',
  text: 'Say how much you need and by when. The seller answers with a price that holds for two weeks.',
  submit: 'Ask for a price',
  thanks: 'Your request is on its way',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readQuoteRequestOptions(
  options: Partial<QuoteRequestOptions> = {},
): QuoteRequestOptions {
  return { ...QUOTE_REQUEST_DEFAULTS, ...options };
}
