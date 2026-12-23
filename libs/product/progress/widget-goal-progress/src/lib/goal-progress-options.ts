/** What a market can choose about this widget. */
export interface GoalProgressOptions {
  readonly title: string;
  readonly attribute: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const GOAL_PROGRESS_DEFAULTS: GoalProgressOptions = {
  title: 'Group order',
  attribute: 'joined',
  target: 50,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGoalProgressOptions(
  options: Partial<GoalProgressOptions> = {},
): GoalProgressOptions {
  const chosen = { ...GOAL_PROGRESS_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(5000, Math.max(1, chosen.target)),
  };
}
