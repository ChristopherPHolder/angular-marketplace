/** What a market can choose about this widget. */
export interface AwaitingQuotesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWAITING_QUOTES_DEFAULTS: AwaitingQuotesOptions = {
  title: 'Awaiting quotes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAwaitingQuotesOptions(
  options: Partial<AwaitingQuotesOptions> = {},
): AwaitingQuotesOptions {
  const chosen = { ...AWAITING_QUOTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
