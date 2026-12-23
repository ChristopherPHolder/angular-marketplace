/** What a market can choose about this widget. */
export interface OutOfDateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUT_OF_DATE_DEFAULTS: OutOfDateOptions = {
  title: 'Out of date',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutOfDateOptions(
  options: Partial<OutOfDateOptions> = {},
): OutOfDateOptions {
  const chosen = { ...OUT_OF_DATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
