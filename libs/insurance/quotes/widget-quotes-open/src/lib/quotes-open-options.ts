/** What a market can choose about this widget. */
export interface QuotesOpenOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUOTES_OPEN_DEFAULTS: QuotesOpenOptions = {
  title: 'Open quotes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readQuotesOpenOptions(
  options: Partial<QuotesOpenOptions> = {},
): QuotesOpenOptions {
  const chosen = { ...QUOTES_OPEN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
