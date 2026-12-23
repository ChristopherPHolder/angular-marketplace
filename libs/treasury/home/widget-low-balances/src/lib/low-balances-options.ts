/** What a market can choose about this widget. */
export interface LowBalancesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOW_BALANCES_DEFAULTS: LowBalancesOptions = {
  title: 'Balances to watch',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLowBalancesOptions(
  options: Partial<LowBalancesOptions> = {},
): LowBalancesOptions {
  const chosen = { ...LOW_BALANCES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
