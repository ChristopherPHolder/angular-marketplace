import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Your biggest customers.
 * Only for people with `customers.key-accounts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/key-accounts'),
      permissionGuard('customers.key-accounts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Key accounts',
        resolve: { page: pageLayout('customers/key-accounts/key-accounts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/key-accounts/feature-key-accounts'
            )
          ).KeyAccountsPage,
      },
      {
        path: 'key-account/:id',
        title: 'Key account',
        resolve: { page: pageLayout('customers/key-accounts/key-account') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/key-accounts/feature-key-account'
            )
          ).KeyAccountPage,
      },
      {
        path: 'account-plan',
        title: 'Account plan',
        resolve: { page: pageLayout('customers/key-accounts/account-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/key-accounts/feature-account-plan'
            )
          ).AccountPlanPage,
      },
    ],
  },
];
