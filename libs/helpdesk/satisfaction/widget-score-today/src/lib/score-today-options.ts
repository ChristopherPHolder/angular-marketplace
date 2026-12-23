/** What a market can choose about this widget. */
export interface ScoreTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SCORE_TODAY_DEFAULTS: ScoreTodayOptions = {
  title: 'Scores',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readScoreTodayOptions(
  options: Partial<ScoreTodayOptions> = {},
): ScoreTodayOptions {
  const chosen = { ...SCORE_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
