/** What a market can choose about this widget. */
export interface NewExceptionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_EXCEPTIONS_DEFAULTS: NewExceptionsOptions = {
  title: 'New exceptions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewExceptionsOptions(
  options: Partial<NewExceptionsOptions> = {},
): NewExceptionsOptions {
  const chosen = { ...NEW_EXCEPTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
