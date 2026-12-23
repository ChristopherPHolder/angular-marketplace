/** What a market can choose about this widget. */
export interface BudgetLeftOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUDGET_LEFT_DEFAULTS: BudgetLeftOptions = {
  title: 'Budget used, in percent',
  target: 100,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBudgetLeftOptions(
  options: Partial<BudgetLeftOptions> = {},
): BudgetLeftOptions {
  const chosen = { ...BUDGET_LEFT_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(10000, Math.max(1, chosen.target)),
  };
}
