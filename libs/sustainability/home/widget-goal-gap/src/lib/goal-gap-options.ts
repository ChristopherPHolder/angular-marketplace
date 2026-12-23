/** What a market can choose about this widget. */
export interface GoalGapOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GOAL_GAP_DEFAULTS: GoalGapOptions = {
  title: 'Climate goals reached',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readGoalGapOptions(
  options: Partial<GoalGapOptions> = {},
): GoalGapOptions {
  return { ...GOAL_GAP_DEFAULTS, ...options };
}
