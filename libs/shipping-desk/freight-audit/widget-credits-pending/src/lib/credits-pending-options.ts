/** What a market can choose about this widget. */
export interface CreditsPendingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CREDITS_PENDING_DEFAULTS: CreditsPendingOptions = {
  title: 'Credits pending',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCreditsPendingOptions(
  options: Partial<CreditsPendingOptions> = {},
): CreditsPendingOptions {
  const chosen = { ...CREDITS_PENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
