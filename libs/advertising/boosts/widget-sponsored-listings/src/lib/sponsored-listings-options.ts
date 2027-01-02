/** What a market can choose about this widget. */
export interface SponsoredListingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
  /** `by-chance` gives everybody who pays the same chance: another order at every visit. */
  readonly order: 'newest' | 'by-chance';
  /**
   * `with-chips` has a chip for every fact, says who sells it and has buttons.
   * `photo-first` has a large picture, and one line of facts.
   */
  readonly card: 'small' | 'with-chips' | 'photo-first';
}

export const SPONSORED_LISTINGS_DEFAULTS: SponsoredListingsOptions = {
  title: 'Sponsored',
  count: 4,
  whenEmpty: 'say',
  order: 'newest',
  card: 'small',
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
