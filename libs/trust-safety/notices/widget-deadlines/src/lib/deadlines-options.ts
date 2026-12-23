/** What a market can choose about this widget. */
export interface DeadlinesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEADLINES_DEFAULTS: DeadlinesOptions = {
  title: 'Deadlines',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeadlinesOptions(
  options: Partial<DeadlinesOptions> = {},
): DeadlinesOptions {
  const chosen = { ...DEADLINES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
