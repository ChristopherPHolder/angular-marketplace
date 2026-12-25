import { pagesOf } from '@marketplace/core/kinds/feature';
import { BudgetsStore } from '@marketplace/finance/budgets/data-access';
import { BUDGET_VIEWS } from '@marketplace/entities/budget/ui';

/** How much may be spent, and how much is gone. */
export const routes = pagesOf(
  {
    domain: 'finance/budgets',
    access: 'permission',
    store: BudgetsStore,
    views: BUDGET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'budgets',
      title: 'Budgets',
      intro: 'Every budget with what is used of it.',
    },
    {
      page: 'detail',
      name: 'budget',
      title: 'Budget',
    },
    {
      page: 'create',
      name: 'plan-a-budget',
      title: 'Plan a budget',
      intro: 'Say for whom, how much, and when to warn.',
      submit: 'Plan it',
      done: 'It is planned. It counts from its first day.',
    },
  ],
);
