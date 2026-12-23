/** What a market can choose about this widget. */
export interface ExceptionsMadeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXCEPTIONS_MADE_DEFAULTS: ExceptionsMadeOptions = {
  title: 'Policies under review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExceptionsMadeOptions(
  options: Partial<ExceptionsMadeOptions> = {},
): ExceptionsMadeOptions {
  const chosen = { ...EXCEPTIONS_MADE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
