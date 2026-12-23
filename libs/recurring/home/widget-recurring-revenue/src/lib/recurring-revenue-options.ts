/** What a market can choose about this widget. */
export interface RecurringRevenueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECURRING_REVENUE_DEFAULTS: RecurringRevenueOptions = {
  title: 'Revenue by period',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecurringRevenueOptions(
  options: Partial<RecurringRevenueOptions> = {},
): RecurringRevenueOptions {
  const chosen = { ...RECURRING_REVENUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
