import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Accounts for machines.
 * Only for people with `identity.service-accounts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/service-accounts'),
      permissionGuard('identity.service-accounts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Service accounts',
        resolve: {
          page: pageLayout('identity/service-accounts/service-accounts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/service-accounts/feature-service-accounts'
            )
          ).ServiceAccountsPage,
      },
      {
        path: 'service-account/:id',
        title: 'Service account',
        resolve: {
          page: pageLayout('identity/service-accounts/service-account'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/service-accounts/feature-service-account'
            )
          ).ServiceAccountPage,
      },
      {
        path: 'create-a-service-account',
        title: 'Create a service account',
        resolve: {
          page: pageLayout(
            'identity/service-accounts/create-a-service-account',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/service-accounts/feature-create-a-service-account'
            )
          ).CreateAServiceAccountPage,
      },
      {
        path: 'machine-access',
        title: 'Machine access',
        resolve: {
          page: pageLayout('identity/service-accounts/machine-access'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/service-accounts/feature-machine-access'
            )
          ).MachineAccessPage,
      },
      {
        path: 'rotate-a-secret',
        title: 'Rotate a secret',
        resolve: {
          page: pageLayout('identity/service-accounts/rotate-a-secret'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/service-accounts/feature-rotate-a-secret'
            )
          ).RotateASecretPage,
      },
    ],
  },
];
