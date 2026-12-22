import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { REVENUE, REVENUE_BY_LISTING } from './reports';
/**
 * What comes in.
 * Only for people with `insights.revenue.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/revenue'),
      permissionGuard('insights.revenue.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: REVENUE.title,
        data: { report: REVENUE },
        resolve: { page: pageLayout('insights/revenue/revenue') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
      {
        path: 'revenue-by-listing',
        title: REVENUE_BY_LISTING.title,
        data: { report: REVENUE_BY_LISTING },
        resolve: { page: pageLayout('insights/revenue/revenue-by-listing') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
