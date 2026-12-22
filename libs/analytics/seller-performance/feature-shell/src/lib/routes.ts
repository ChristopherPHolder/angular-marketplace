import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { SELLER_PERFORMANCE } from './reports';
/**
 * How sellers are doing.
 * Only for people with `analytics.seller-performance.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.seller-performance.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: SELLER_PERFORMANCE.title,
        data: { report: SELLER_PERFORMANCE },
        resolve: {
          page: pageLayout('analytics/seller-performance/seller-performance'),
        },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
