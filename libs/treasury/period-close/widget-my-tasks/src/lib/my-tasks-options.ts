/** What a market can choose about this widget. */
export interface MyTasksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_TASKS_DEFAULTS: MyTasksOptions = {
  title: 'My close tasks',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyTasksOptions(
  options: Partial<MyTasksOptions> = {},
): MyTasksOptions {
  const chosen = { ...MY_TASKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
