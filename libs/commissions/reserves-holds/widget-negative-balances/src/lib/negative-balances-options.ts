/** What a market can choose about this widget. */
export interface NegativeBalancesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEGATIVE_BALANCES_DEFAULTS: NegativeBalancesOptions = {
  title: 'Negative balances',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNegativeBalancesOptions(
  options: Partial<NegativeBalancesOptions> = {},
): NegativeBalancesOptions {
  const chosen = { ...NEGATIVE_BALANCES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
