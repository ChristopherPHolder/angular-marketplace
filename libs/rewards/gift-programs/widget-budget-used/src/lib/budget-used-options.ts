/** What a market can choose about this widget. */
export interface BudgetUsedOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUDGET_USED_DEFAULTS: BudgetUsedOptions = {
  title: 'Gifts handed out',
  target: 100,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBudgetUsedOptions(
  options: Partial<BudgetUsedOptions> = {},
): BudgetUsedOptions {
  const chosen = { ...BUDGET_USED_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(1000, Math.max(1, chosen.target)),
  };
}
