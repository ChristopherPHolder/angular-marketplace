import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { WIDGET_PERFORMANCE } from './reports';
/**
 * What each part of a page brings.
 * Only for people with `analytics.widget-performance.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.widget-performance.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: WIDGET_PERFORMANCE.title,
        data: { report: WIDGET_PERFORMANCE },
        resolve: {
          page: pageLayout('analytics/widget-performance/widget-performance'),
        },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
