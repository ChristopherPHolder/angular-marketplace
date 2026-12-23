/** What a market can choose about this widget. */
export interface LowScoresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOW_SCORES_DEFAULTS: LowScoresOptions = {
  title: 'Hard to repair',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLowScoresOptions(
  options: Partial<LowScoresOptions> = {},
): LowScoresOptions {
  const chosen = { ...LOW_SCORES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
