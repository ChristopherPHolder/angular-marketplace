import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The accounts money is booked on.
 * Only for people with `finance.accounts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/accounts'),
      permissionGuard('finance.accounts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ledger accounts',
        resolve: { page: pageLayout('finance/accounts/ledger-accounts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/accounts/feature-ledger-accounts'
            )
          ).LedgerAccountsPage,
      },
      {
        path: 'ledger-account/:id',
        title: 'Ledger account',
        resolve: { page: pageLayout('finance/accounts/ledger-account') },
        loadComponent: async () =>
          (await import('@marketplace/finance/accounts/feature-ledger-account'))
            .LedgerAccountPage,
      },
    ],
  },
];
