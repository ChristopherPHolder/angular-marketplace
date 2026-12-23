import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What ads may cost.
 * Only for people with `advertising.budgets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('advertising/budgets'),
      permissionGuard('advertising.budgets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Budgets',
        resolve: { page: pageLayout('advertising/budgets/budgets') },
        loadComponent: async () =>
          (await import('@marketplace/advertising/budgets/feature-budgets'))
            .BudgetsPage,
      },
    ],
  },
];
