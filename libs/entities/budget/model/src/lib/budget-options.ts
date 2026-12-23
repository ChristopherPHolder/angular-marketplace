/** One of a few answers. The label is in English, for the `text` pipe. */
export interface BudgetOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type BudgetStatus = 'planned' | 'active' | 'closed' | 'archived';

/** In the order things usually go. */
export const BUDGET_STATUSES: readonly BudgetOption<BudgetStatus>[] = [
  { value: 'planned', label: 'Planned', tone: 'primary' },
  { value: 'active', label: 'In use', tone: 'success' },
  { value: 'closed', label: 'Closed', tone: 'neutral' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type BudgetPeriod = 'month' | 'quarter' | 'year';

export const BUDGET_PERIOD_OPTIONS: readonly BudgetOption<BudgetPeriod>[] = [
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'quarter', label: 'Quarter', tone: 'neutral' },
  { value: 'year', label: 'Year', tone: 'neutral' },
];

/** How to show an answer: `budgetOption(BUDGET_STATUSES, budget.status)`. */
export function budgetOption<Value extends string>(
  options: readonly BudgetOption<Value>[],
  value: Value,
): BudgetOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
