/** What a market can choose about this widget. */
export interface BudgetLeftOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUDGET_LEFT_DEFAULTS: BudgetLeftOptions = {
  title: 'Budget left',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBudgetLeftOptions(
  options: Partial<BudgetLeftOptions> = {},
): BudgetLeftOptions {
  return { ...BUDGET_LEFT_DEFAULTS, ...options };
}
