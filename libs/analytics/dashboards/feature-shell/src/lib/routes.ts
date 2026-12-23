import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Numbers on one page.
 * Only for people with `analytics.dashboards.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.dashboards.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Dashboards',
        resolve: { page: pageLayout('analytics/dashboards/dashboards') },
        loadComponent: async () =>
          (await import('@marketplace/analytics/dashboards/feature-dashboards'))
            .DashboardsPage,
      },
      {
        path: 'dashboard/:id',
        title: 'Dashboard',
        resolve: { page: pageLayout('analytics/dashboards/dashboard') },
        loadComponent: async () =>
          (await import('@marketplace/analytics/dashboards/feature-dashboard'))
            .DashboardPage,
      },
      {
        path: 'dashboard-editor',
        title: 'Dashboard editor',
        resolve: { page: pageLayout('analytics/dashboards/dashboard-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/analytics/dashboards/feature-dashboard-editor'
            )
          ).DashboardEditorPage,
      },
    ],
  },
];
