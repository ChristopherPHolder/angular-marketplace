import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { MARKET_HEALTH } from './reports';
/**
 * Whether a market is well.
 * Only for people with `analytics.health.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.health.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: MARKET_HEALTH.title,
        data: { report: MARKET_HEALTH },
        resolve: { page: pageLayout('analytics/health/market-health') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
