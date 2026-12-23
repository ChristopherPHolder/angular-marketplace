import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Step by step to a sale.
 * Only for people with `analytics.funnels.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.funnels.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Funnels',
        resolve: { page: pageLayout('analytics/funnels/funnels') },
        loadComponent: async () =>
          (await import('@marketplace/analytics/funnels/feature-funnels'))
            .FunnelsPage,
      },
      {
        path: 'funnel/:id',
        title: 'Funnel',
        resolve: { page: pageLayout('analytics/funnels/funnel') },
        loadComponent: async () =>
          (await import('@marketplace/analytics/funnels/feature-funnel'))
            .FunnelPage,
      },
    ],
  },
];
