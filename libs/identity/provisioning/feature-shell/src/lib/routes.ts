import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Accounts created and removed automatically.
 * Only for people with `identity.provisioning.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/provisioning'),
      permissionGuard('identity.provisioning.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Provisioning runs',
        resolve: {
          page: pageLayout('identity/provisioning/provisioning-runs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/provisioning/feature-provisioning-runs'
            )
          ).ProvisioningRunsPage,
      },
      {
        path: 'provisioning-run/:id',
        title: 'Provisioning run',
        resolve: { page: pageLayout('identity/provisioning/provisioning-run') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/provisioning/feature-provisioning-run'
            )
          ).ProvisioningRunPage,
      },
      {
        path: 'set-up-provisioning',
        title: 'Set up provisioning',
        resolve: {
          page: pageLayout('identity/provisioning/set-up-provisioning'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/provisioning/feature-set-up-provisioning'
            )
          ).SetUpProvisioningPage,
      },
      {
        path: 'provisioning-coverage',
        title: 'Provisioning coverage',
        resolve: {
          page: pageLayout('identity/provisioning/provisioning-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/provisioning/feature-provisioning-coverage'
            )
          ).ProvisioningCoveragePage,
      },
      {
        path: 'map-a-group-to-a-role',
        title: 'Map a group to a role',
        resolve: {
          page: pageLayout('identity/provisioning/map-a-group-to-a-role'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/provisioning/feature-map-a-group-to-a-role'
            )
          ).MapAGroupToARolePage,
      },
    ],
  },
];
