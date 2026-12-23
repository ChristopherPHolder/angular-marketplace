/** What a market can choose about this widget. */
export interface DeadEndsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEAD_ENDS_DEFAULTS: DeadEndsOptions = {
  title: 'Dead ends',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeadEndsOptions(
  options: Partial<DeadEndsOptions> = {},
): DeadEndsOptions {
  const chosen = { ...DEAD_ENDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
