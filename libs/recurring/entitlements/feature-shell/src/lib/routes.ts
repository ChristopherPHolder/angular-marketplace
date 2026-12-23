import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What subscribers may use.
 * Only for people with `recurring.entitlements.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/entitlements'),
      permissionGuard('recurring.entitlements.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Entitlements',
        resolve: { page: pageLayout('recurring/entitlements/entitlements') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/entitlements/feature-entitlements'
            )
          ).EntitlementsPage,
      },
      {
        path: 'entitlement/:id',
        title: 'Entitlement',
        resolve: { page: pageLayout('recurring/entitlements/entitlement') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/entitlements/feature-entitlement'
            )
          ).EntitlementPage,
      },
      {
        path: 'grant-an-entitlement',
        title: 'Grant an entitlement',
        resolve: {
          page: pageLayout('recurring/entitlements/grant-an-entitlement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/entitlements/feature-grant-an-entitlement'
            )
          ).GrantAnEntitlementPage,
      },
      {
        path: 'entitlement-usage',
        title: 'Entitlement usage',
        resolve: {
          page: pageLayout('recurring/entitlements/entitlement-usage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/entitlements/feature-entitlement-usage'
            )
          ).EntitlementUsagePage,
      },
      {
        path: 'revoke-access',
        title: 'Revoke access',
        resolve: { page: pageLayout('recurring/entitlements/revoke-access') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/entitlements/feature-revoke-access'
            )
          ).RevokeAccessPage,
      },
    ],
  },
];
