/** One of a few answers. The label is in English, for the `text` pipe. */
export interface GoalOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type GoalStatus = 'on-track' | 'at-risk' | 'reached' | 'dropped';

/** In the order things usually go. */
export const GOAL_STATUSES: readonly GoalOption<GoalStatus>[] = [
  { value: 'on-track', label: 'On track', tone: 'success' },
  { value: 'at-risk', label: 'At risk', tone: 'warning' },
  { value: 'reached', label: 'Reached', tone: 'primary' },
  { value: 'dropped', label: 'Dropped', tone: 'neutral' },
];

/** How to show an answer: `goalOption(GOAL_STATUSES, goal.status)`. */
export function goalOption<Value extends string>(
  options: readonly GoalOption<Value>[],
  value: Value,
): GoalOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
