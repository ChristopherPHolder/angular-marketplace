/** What a market can choose about this widget. */
export interface BudgetRemainingOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUDGET_REMAINING_DEFAULTS: BudgetRemainingOptions = {
  title: 'Promotion budget used',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBudgetRemainingOptions(
  options: Partial<BudgetRemainingOptions> = {},
): BudgetRemainingOptions {
  return { ...BUDGET_REMAINING_DEFAULTS, ...options };
}
