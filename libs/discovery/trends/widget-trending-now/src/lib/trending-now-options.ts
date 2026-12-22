/** What a market can choose about this widget. */
export interface TrendingNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRENDING_NOW_DEFAULTS: TrendingNowOptions = {
  title: 'Popular right now',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTrendingNowOptions(
  options: Partial<TrendingNowOptions> = {},
): TrendingNowOptions {
  const chosen = { ...TRENDING_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
