/** What a market can choose about this widget. */
export interface SimilarListingsOptions {
  readonly title: string;
  readonly count: number;
  /** `simple` is the picture, the name and the price. */
  readonly card: 'full' | 'simple';
  readonly whenEmpty: 'hide' | 'say';
  /** `with-chips` has a chip for every fact, and buttons. */
  readonly card: 'small' | 'with-chips';
}

export const SIMILAR_LISTINGS_DEFAULTS: SimilarListingsOptions = {
  title: 'Similar listings',
  count: 6,
  card: 'full',
  whenEmpty: 'hide',
  card: 'small',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSimilarListingsOptions(
  options: Partial<SimilarListingsOptions> = {},
): SimilarListingsOptions {
  const chosen = { ...SIMILAR_LISTINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
