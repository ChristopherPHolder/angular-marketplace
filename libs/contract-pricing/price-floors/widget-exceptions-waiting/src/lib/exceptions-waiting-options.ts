/** What a market can choose about this widget. */
export interface ExceptionsWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXCEPTIONS_WAITING_DEFAULTS: ExceptionsWaitingOptions = {
  title: 'Exceptions in test',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExceptionsWaitingOptions(
  options: Partial<ExceptionsWaitingOptions> = {},
): ExceptionsWaitingOptions {
  const chosen = { ...EXCEPTIONS_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
