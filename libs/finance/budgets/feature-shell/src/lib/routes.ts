import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How much may be spent, and how much is gone.
 * Only for people with `finance.budgets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/budgets'),
      permissionGuard('finance.budgets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Budgets',
        resolve: { page: pageLayout('finance/budgets/budgets') },
        loadComponent: async () =>
          (await import('@marketplace/finance/budgets/feature-budgets'))
            .BudgetsPage,
      },
      {
        path: 'budget/:id',
        title: 'Budget',
        resolve: { page: pageLayout('finance/budgets/budget') },
        loadComponent: async () =>
          (await import('@marketplace/finance/budgets/feature-budget'))
            .BudgetPage,
      },
      {
        path: 'plan-a-budget',
        title: 'Plan a budget',
        resolve: { page: pageLayout('finance/budgets/plan-a-budget') },
        loadComponent: async () =>
          (await import('@marketplace/finance/budgets/feature-plan-a-budget'))
            .PlanABudgetPage,
      },
    ],
  },
];
