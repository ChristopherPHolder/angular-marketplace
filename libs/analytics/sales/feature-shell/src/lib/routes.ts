import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { MARKET_SALES } from './reports';
/**
 * What is sold on a market.
 * Only for people with `analytics.sales.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.sales.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: MARKET_SALES.title,
        data: { report: MARKET_SALES },
        resolve: { page: pageLayout('analytics/sales/market-sales') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
