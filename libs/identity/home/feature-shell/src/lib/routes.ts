import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The accounts and their state.
 * Only for people with `identity.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/home'),
      permissionGuard('identity.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Accounts',
        resolve: { page: pageLayout('identity/home/accounts') },
        loadComponent: async () =>
          (await import('@marketplace/identity/home/feature-accounts'))
            .AccountsPage,
      },
      {
        path: 'account-detail/:id',
        title: 'Account detail',
        resolve: { page: pageLayout('identity/home/account-detail') },
        loadComponent: async () =>
          (await import('@marketplace/identity/home/feature-account-detail'))
            .AccountDetailPage,
      },
      {
        path: 'provision-an-account',
        title: 'Provision an account',
        resolve: { page: pageLayout('identity/home/provision-an-account') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/home/feature-provision-an-account'
            )
          ).ProvisionAnAccountPage,
      },
      {
        path: 'identity-overview',
        title: 'Identity overview',
        resolve: { page: pageLayout('identity/home/identity-overview') },
        loadComponent: async () =>
          (await import('@marketplace/identity/home/feature-identity-overview'))
            .IdentityOverviewPage,
      },
      {
        path: 'deactivate-in-bulk',
        title: 'Deactivate in bulk',
        resolve: { page: pageLayout('identity/home/deactivate-in-bulk') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/home/feature-deactivate-in-bulk'
            )
          ).DeactivateInBulkPage,
      },
    ],
  },
];
