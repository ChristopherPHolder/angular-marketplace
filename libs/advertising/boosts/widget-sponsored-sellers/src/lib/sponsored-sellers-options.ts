/** What a market can choose about this widget. */
export interface SponsoredSellersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPONSORED_SELLERS_DEFAULTS: SponsoredSellersOptions = {
  title: 'Sponsored sellers',
  count: 3,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSponsoredSellersOptions(
  options: Partial<SponsoredSellersOptions> = {},
): SponsoredSellersOptions {
  const chosen = { ...SPONSORED_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
