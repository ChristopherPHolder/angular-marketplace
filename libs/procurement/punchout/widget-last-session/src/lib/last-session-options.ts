/** What a market can choose about this widget. */
export interface LastSessionOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_SESSION_DEFAULTS: LastSessionOptions = {
  title: 'Last punchout sessions',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastSessionOptions(
  options: Partial<LastSessionOptions> = {},
): LastSessionOptions {
  const chosen = { ...LAST_SESSION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
