/** What a market can choose about this widget. */
export interface BudgetOfHoursOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUDGET_OF_HOURS_DEFAULTS: BudgetOfHoursOptions = {
  title: 'Time approved',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBudgetOfHoursOptions(
  options: Partial<BudgetOfHoursOptions> = {},
): BudgetOfHoursOptions {
  return { ...BUDGET_OF_HOURS_DEFAULTS, ...options };
}
