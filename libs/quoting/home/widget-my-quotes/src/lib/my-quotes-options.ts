/** What a market can choose about this widget. */
export interface MyQuotesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_QUOTES_DEFAULTS: MyQuotesOptions = {
  title: 'My quotes',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyQuotesOptions(
  options: Partial<MyQuotesOptions> = {},
): MyQuotesOptions {
  const chosen = { ...MY_QUOTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
