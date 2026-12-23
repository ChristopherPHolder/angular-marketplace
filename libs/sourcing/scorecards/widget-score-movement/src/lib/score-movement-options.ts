/** What a market can choose about this widget. */
export interface ScoreMovementOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SCORE_MOVEMENT_DEFAULTS: ScoreMovementOptions = {
  title: 'Scores by measure',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readScoreMovementOptions(
  options: Partial<ScoreMovementOptions> = {},
): ScoreMovementOptions {
  const chosen = { ...SCORE_MOVEMENT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
