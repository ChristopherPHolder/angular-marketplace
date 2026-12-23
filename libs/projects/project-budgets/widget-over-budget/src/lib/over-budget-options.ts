/** What a market can choose about this widget. */
export interface OverBudgetOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVER_BUDGET_DEFAULTS: OverBudgetOptions = {
  title: 'Budgets to watch',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverBudgetOptions(
  options: Partial<OverBudgetOptions> = {},
): OverBudgetOptions {
  const chosen = { ...OVER_BUDGET_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
