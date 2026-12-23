/** What a market can choose about this widget. */
export interface LowRatingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOW_RATINGS_DEFAULTS: LowRatingsOptions = {
  title: 'Low ratings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLowRatingsOptions(
  options: Partial<LowRatingsOptions> = {},
): LowRatingsOptions {
  const chosen = { ...LOW_RATINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
