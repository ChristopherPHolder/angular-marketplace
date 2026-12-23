/** What a market can choose about this widget. */
export interface RatingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RATINGS_DEFAULTS: RatingsOptions = {
  title: 'Team by role',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRatingsOptions(
  options: Partial<RatingsOptions> = {},
): RatingsOptions {
  const chosen = { ...RATINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
