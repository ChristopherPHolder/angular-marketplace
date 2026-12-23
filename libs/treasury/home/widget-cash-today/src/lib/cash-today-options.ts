/** What a market can choose about this widget. */
export interface CashTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CASH_TODAY_DEFAULTS: CashTodayOptions = {
  title: 'Cash by method',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCashTodayOptions(
  options: Partial<CashTodayOptions> = {},
): CashTodayOptions {
  const chosen = { ...CASH_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
