import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Alerts about integrations.
 * Only for people with `integrations.monitoring.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/monitoring'),
      permissionGuard('integrations.monitoring.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Integration alerts',
        resolve: {
          page: pageLayout('integrations/monitoring/integration-alerts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/monitoring/feature-integration-alerts'
            )
          ).IntegrationAlertsPage,
      },
      {
        path: 'integration-alert/:id',
        title: 'Integration alert',
        resolve: {
          page: pageLayout('integrations/monitoring/integration-alert'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/monitoring/feature-integration-alert'
            )
          ).IntegrationAlertPage,
      },
      {
        path: 'create-an-alert',
        title: 'Create an alert',
        resolve: {
          page: pageLayout('integrations/monitoring/create-an-alert'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/monitoring/feature-create-an-alert'
            )
          ).CreateAnAlertPage,
      },
      {
        path: 'uptime',
        title: 'Uptime',
        resolve: { page: pageLayout('integrations/monitoring/uptime') },
        loadComponent: async () =>
          (await import('@marketplace/integrations/monitoring/feature-uptime'))
            .UptimePage,
      },
      {
        path: 'silence-an-alert',
        title: 'Silence an alert',
        resolve: {
          page: pageLayout('integrations/monitoring/silence-an-alert'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/monitoring/feature-silence-an-alert'
            )
          ).SilenceAnAlertPage,
      },
    ],
  },
];
