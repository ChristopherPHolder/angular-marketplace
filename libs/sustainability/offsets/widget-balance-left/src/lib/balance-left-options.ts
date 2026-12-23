/** What a market can choose about this widget. */
export interface BalanceLeftOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BALANCE_LEFT_DEFAULTS: BalanceLeftOptions = {
  title: 'Offset money by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBalanceLeftOptions(
  options: Partial<BalanceLeftOptions> = {},
): BalanceLeftOptions {
  const chosen = { ...BALANCE_LEFT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
