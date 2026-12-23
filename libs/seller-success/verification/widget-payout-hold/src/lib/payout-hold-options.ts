/** What a market can choose about this widget. */
export interface PayoutHoldOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PAYOUT_HOLD_DEFAULTS: PayoutHoldOptions = {
  title: 'Documents holding payouts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPayoutHoldOptions(
  options: Partial<PayoutHoldOptions> = {},
): PayoutHoldOptions {
  const chosen = { ...PAYOUT_HOLD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
