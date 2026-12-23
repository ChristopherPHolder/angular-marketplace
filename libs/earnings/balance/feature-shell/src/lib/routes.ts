import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a seller has in their account.
 * Only for people with `earnings.balance.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('earnings/balance'),
      permissionGuard('earnings.balance.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Balance',
        resolve: { page: pageLayout('earnings/balance/balance') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/balance/feature-balance'))
            .BalancePage,
      },
      {
        path: 'transactions',
        title: 'Transactions',
        resolve: { page: pageLayout('earnings/balance/transactions') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/balance/feature-transactions'))
            .TransactionsPage,
      },
    ],
  },
];
