import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Links to other systems, and whether they work.
 * Only for people with `integrations.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/home'),
      permissionGuard('integrations.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Connections',
        resolve: { page: pageLayout('integrations/home/connections') },
        loadComponent: async () =>
          (await import('@marketplace/integrations/home/feature-connections'))
            .ConnectionsPage,
      },
      {
        path: 'connection-detail/:id',
        title: 'Connection detail',
        resolve: { page: pageLayout('integrations/home/connection-detail') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/home/feature-connection-detail'
            )
          ).ConnectionDetailPage,
      },
      {
        path: 'set-up-a-connection',
        title: 'Set up a connection',
        resolve: { page: pageLayout('integrations/home/set-up-a-connection') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/home/feature-set-up-a-connection'
            )
          ).SetUpAConnectionPage,
      },
      {
        path: 'integration-health',
        title: 'Integration health',
        resolve: { page: pageLayout('integrations/home/integration-health') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/home/feature-integration-health'
            )
          ).IntegrationHealthPage,
      },
      {
        path: 'rotate-credentials',
        title: 'Rotate credentials',
        resolve: { page: pageLayout('integrations/home/rotate-credentials') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/home/feature-rotate-credentials'
            )
          ).RotateCredentialsPage,
      },
    ],
  },
];
