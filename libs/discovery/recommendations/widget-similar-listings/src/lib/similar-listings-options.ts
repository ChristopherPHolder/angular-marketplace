/** What a market can choose about this widget. */
export interface SimilarListingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SIMILAR_LISTINGS_DEFAULTS: SimilarListingsOptions = {
  title: 'Similar listings',
  count: 6,
  whenEmpty: 'hide',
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
