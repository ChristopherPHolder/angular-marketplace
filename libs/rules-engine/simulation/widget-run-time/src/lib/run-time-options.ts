/** What a market can choose about this widget. */
export interface RunTimeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUN_TIME_DEFAULTS: RunTimeOptions = {
  title: 'Simulations running',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunTimeOptions(
  options: Partial<RunTimeOptions> = {},
): RunTimeOptions {
  const chosen = { ...RUN_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
