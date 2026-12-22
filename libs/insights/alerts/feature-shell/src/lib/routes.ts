import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Being told when a number moves.
 * Only for people with `insights.alerts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/alerts'),
      permissionGuard('insights.alerts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Insight alerts',
        resolve: { page: pageLayout('insights/alerts/insight-alerts') },
        loadComponent: async () =>
          (await import('@marketplace/insights/alerts/feature-insight-alerts'))
            .InsightAlertsPage,
      },
      {
        path: 'create-an-alert',
        title: 'Create an alert',
        resolve: { page: pageLayout('insights/alerts/create-an-alert') },
        loadComponent: async () =>
          (await import('@marketplace/insights/alerts/feature-create-an-alert'))
            .CreateAnAlertPage,
      },
    ],
  },
];
