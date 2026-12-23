/** What a market can choose about this widget. */
export interface UnmatchedOffersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNMATCHED_OFFERS_DEFAULTS: UnmatchedOffersOptions = {
  title: 'Offers without a product',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnmatchedOffersOptions(
  options: Partial<UnmatchedOffersOptions> = {},
): UnmatchedOffersOptions {
  const chosen = { ...UNMATCHED_OFFERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
