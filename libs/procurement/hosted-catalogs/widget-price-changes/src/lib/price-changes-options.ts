/** What a market can choose about this widget. */
export interface PriceChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_CHANGES_DEFAULTS: PriceChangesOptions = {
  title: 'Recently changed items',
  count: 8,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPriceChangesOptions(
  options: Partial<PriceChangesOptions> = {},
): PriceChangesOptions {
  const chosen = { ...PRICE_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
