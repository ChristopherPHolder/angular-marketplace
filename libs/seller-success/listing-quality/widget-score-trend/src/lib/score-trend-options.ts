/** What a market can choose about this widget. */
export interface ScoreTrendOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SCORE_TREND_DEFAULTS: ScoreTrendOptions = {
  title: 'Quality by measure',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readScoreTrendOptions(
  options: Partial<ScoreTrendOptions> = {},
): ScoreTrendOptions {
  const chosen = { ...SCORE_TREND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
