/** What a market can choose about this widget. */
export interface LongSessionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LONG_SESSIONS_DEFAULTS: LongSessionsOptions = {
  title: 'Long sessions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLongSessionsOptions(
  options: Partial<LongSessionsOptions> = {},
): LongSessionsOptions {
  const chosen = { ...LONG_SESSIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
