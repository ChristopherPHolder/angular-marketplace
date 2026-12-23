/** What a market can choose about this widget. */
export interface FraudFlagsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FRAUD_FLAGS_DEFAULTS: FraudFlagsOptions = {
  title: 'Flagged referrals',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFraudFlagsOptions(
  options: Partial<FraudFlagsOptions> = {},
): FraudFlagsOptions {
  const chosen = { ...FRAUD_FLAGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
