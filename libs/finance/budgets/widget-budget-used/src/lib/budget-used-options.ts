/** What a market can choose about this widget. */
export interface BudgetUsedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUDGET_USED_DEFAULTS: BudgetUsedOptions = {
  title: 'Budgets',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBudgetUsedOptions(
  options: Partial<BudgetUsedOptions> = {},
): BudgetUsedOptions {
  const chosen = { ...BUDGET_USED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
