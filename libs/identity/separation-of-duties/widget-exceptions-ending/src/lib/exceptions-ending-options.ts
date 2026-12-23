/** What a market can choose about this widget. */
export interface ExceptionsEndingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXCEPTIONS_ENDING_DEFAULTS: ExceptionsEndingOptions = {
  title: 'Exceptions ending',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExceptionsEndingOptions(
  options: Partial<ExceptionsEndingOptions> = {},
): ExceptionsEndingOptions {
  const chosen = { ...EXCEPTIONS_ENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
