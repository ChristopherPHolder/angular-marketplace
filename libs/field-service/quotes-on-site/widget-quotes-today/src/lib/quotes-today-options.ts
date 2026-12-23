/** What a market can choose about this widget. */
export interface QuotesTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUOTES_TODAY_DEFAULTS: QuotesTodayOptions = {
  title: 'Quotes today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readQuotesTodayOptions(
  options: Partial<QuotesTodayOptions> = {},
): QuotesTodayOptions {
  const chosen = { ...QUOTES_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
