/** What a market can choose about this widget. */
export interface QuotesExpiringOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUOTES_EXPIRING_DEFAULTS: QuotesExpiringOptions = {
  title: 'Next quote runs out',
  link: 'Open the quote',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readQuotesExpiringOptions(
  options: Partial<QuotesExpiringOptions> = {},
): QuotesExpiringOptions {
  return { ...QUOTES_EXPIRING_DEFAULTS, ...options };
}
