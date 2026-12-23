/** What a market can choose about this widget. */
export interface UnauthorisedSellersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNAUTHORISED_SELLERS_DEFAULTS: UnauthorisedSellersOptions = {
  title: 'Items to look into',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnauthorisedSellersOptions(
  options: Partial<UnauthorisedSellersOptions> = {},
): UnauthorisedSellersOptions {
  const chosen = { ...UNAUTHORISED_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
