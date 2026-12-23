import {
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import {
  BUDGET_PERIOD_OPTIONS,
  BUDGET_STATUSES,
  Budget,
  budgetTitle,
} from '@marketplace/entities/budget/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load budgets, and what is worth knowing about each. */
export const budgetData = recordData<Budget>({
  loader: BudgetLoader,
  repository: BudgetRepository,
  label: 'Budget',
  failed: 'We couldn’t load the budgets',
  titleOf: budgetTitle,
  sort: 'title',
  statuses: BUDGET_STATUSES,
  choices: { status: BUDGET_STATUSES, period: BUDGET_PERIOD_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Budget', kind: 'money' },
    { name: 'period', label: 'Per', kind: 'choice' },
  ],
});
