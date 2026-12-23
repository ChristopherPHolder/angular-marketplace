import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { SEARCH_QUALITY } from './reports';
/**
 * Whether people find things.
 * Only for people with `analytics.search-quality.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.search-quality.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: SEARCH_QUALITY.title,
        data: { report: SEARCH_QUALITY },
        resolve: {
          page: pageLayout('analytics/search-quality/search-quality'),
        },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
      {
        path: 'searches-without-results',
        title: 'Searches without results',
        resolve: {
          page: pageLayout('analytics/search-quality/searches-without-results'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/analytics/search-quality/feature-searches-without-results'
            )
          ).SearchesWithoutResultsPage,
      },
    ],
  },
];
