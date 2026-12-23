/** What a market can choose about this widget. */
export interface DeadLettersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEAD_LETTERS_DEFAULTS: DeadLettersOptions = {
  title: 'Dead letters',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeadLettersOptions(
  options: Partial<DeadLettersOptions> = {},
): DeadLettersOptions {
  const chosen = { ...DEAD_LETTERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
