/** What a market can choose about this widget. */
export interface UnhappyCustomersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNHAPPY_CUSTOMERS_DEFAULTS: UnhappyCustomersOptions = {
  title: 'Surveys still open',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnhappyCustomersOptions(
  options: Partial<UnhappyCustomersOptions> = {},
): UnhappyCustomersOptions {
  const chosen = { ...UNHAPPY_CUSTOMERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
