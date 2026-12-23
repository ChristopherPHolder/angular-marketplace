/** What a market can choose about this widget. */
export interface UnusedCreditOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNUSED_CREDIT_DEFAULTS: UnusedCreditOptions = {
  title: 'Unused credit',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnusedCreditOptions(
  options: Partial<UnusedCreditOptions> = {},
): UnusedCreditOptions {
  const chosen = { ...UNUSED_CREDIT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
