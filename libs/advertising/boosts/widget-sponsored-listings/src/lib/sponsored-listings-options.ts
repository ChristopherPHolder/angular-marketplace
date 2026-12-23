/** What a market can choose about this widget. */
export interface SponsoredListingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPONSORED_LISTINGS_DEFAULTS: SponsoredListingsOptions = {
  title: 'Sponsored',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSponsoredListingsOptions(
  options: Partial<SponsoredListingsOptions> = {},
): SponsoredListingsOptions {
  const chosen = { ...SPONSORED_LISTINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
