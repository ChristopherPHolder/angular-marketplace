import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { QUALITY_OF_SERVICE } from './reports';
/**
 * How well people are looked after.
 * Only for people with `analytics.service-quality.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.service-quality.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: QUALITY_OF_SERVICE.title,
        data: { report: QUALITY_OF_SERVICE },
        resolve: {
          page: pageLayout('analytics/service-quality/quality-of-service'),
        },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
