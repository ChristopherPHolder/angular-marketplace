/** What a market can choose about this widget. */
export interface MonthlyBillingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MONTHLY_BILLING_DEFAULTS: MonthlyBillingOptions = {
  title: 'Contract value',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMonthlyBillingOptions(
  options: Partial<MonthlyBillingOptions> = {},
): MonthlyBillingOptions {
  const chosen = { ...MONTHLY_BILLING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
