import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Companies that manage their own people.
 * Only for people with `identity.delegated-admin.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/delegated-admin'),
      permissionGuard('identity.delegated-admin.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Delegated administrators',
        resolve: {
          page: pageLayout('identity/delegated-admin/delegated-administrators'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/delegated-admin/feature-delegated-administrators'
            )
          ).DelegatedAdministratorsPage,
      },
      {
        path: 'delegated-administrator/:id',
        title: 'Delegated administrator',
        resolve: {
          page: pageLayout('identity/delegated-admin/delegated-administrator'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/delegated-admin/feature-delegated-administrator'
            )
          ).DelegatedAdministratorPage,
      },
      {
        path: 'appoint-an-administrator',
        title: 'Appoint an administrator',
        resolve: {
          page: pageLayout('identity/delegated-admin/appoint-an-administrator'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/delegated-admin/feature-appoint-an-administrator'
            )
          ).AppointAnAdministratorPage,
      },
      {
        path: 'delegation-coverage',
        title: 'Delegation coverage',
        resolve: {
          page: pageLayout('identity/delegated-admin/delegation-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/delegated-admin/feature-delegation-coverage'
            )
          ).DelegationCoveragePage,
      },
      {
        path: 'limit-an-administrator',
        title: 'Limit an administrator',
        resolve: {
          page: pageLayout('identity/delegated-admin/limit-an-administrator'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/delegated-admin/feature-limit-an-administrator'
            )
          ).LimitAnAdministratorPage,
      },
    ],
  },
];
