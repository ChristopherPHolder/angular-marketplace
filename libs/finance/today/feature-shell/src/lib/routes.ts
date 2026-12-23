import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The money of the company at a glance.
 * Only for people with `finance.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/today'),
      permissionGuard('finance.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Finance today',
        resolve: { page: pageLayout('finance/today/finance-today') },
        loadComponent: async () =>
          (await import('@marketplace/finance/today/feature-finance-today'))
            .FinanceTodayPage,
      },
    ],
  },
];
