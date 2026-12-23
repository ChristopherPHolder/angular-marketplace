/** What a market can choose about this widget. */
export interface WorstListingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WORST_LISTINGS_DEFAULTS: WorstListingsOptions = {
  title: 'Listings to improve',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWorstListingsOptions(
  options: Partial<WorstListingsOptions> = {},
): WorstListingsOptions {
  const chosen = { ...WORST_LISTINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
