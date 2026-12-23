import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Test and live setups of the integrations.
 * Only for people with `integrations.environments.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/environments'),
      permissionGuard('integrations.environments.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Integration environments',
        resolve: {
          page: pageLayout(
            'integrations/environments/integration-environments',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/environments/feature-integration-environments'
            )
          ).IntegrationEnvironmentsPage,
      },
      {
        path: 'integration-environment/:id',
        title: 'Integration environment',
        resolve: {
          page: pageLayout('integrations/environments/integration-environment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/environments/feature-integration-environment'
            )
          ).IntegrationEnvironmentPage,
      },
      {
        path: 'clone-an-environment',
        title: 'Clone an environment',
        resolve: {
          page: pageLayout('integrations/environments/clone-an-environment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/environments/feature-clone-an-environment'
            )
          ).CloneAnEnvironmentPage,
      },
      {
        path: 'promotion-status',
        title: 'Promotion status',
        resolve: {
          page: pageLayout('integrations/environments/promotion-status'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/environments/feature-promotion-status'
            )
          ).PromotionStatusPage,
      },
      {
        path: 'promote-a-configuration',
        title: 'Promote a configuration',
        resolve: {
          page: pageLayout('integrations/environments/promote-a-configuration'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/environments/feature-promote-a-configuration'
            )
          ).PromoteAConfigurationPage,
      },
    ],
  },
];
