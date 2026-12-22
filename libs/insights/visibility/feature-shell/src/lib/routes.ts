import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { VISIBILITY, LISTING_VISIBILITY } from './reports';
/**
 * How often listings are seen.
 * Only for people with `insights.visibility.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/visibility'),
      permissionGuard('insights.visibility.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: VISIBILITY.title,
        data: { report: VISIBILITY },
        resolve: { page: pageLayout('insights/visibility/visibility') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
      {
        path: 'listing-visibility/:id',
        title: LISTING_VISIBILITY.title,
        data: { report: LISTING_VISIBILITY },
        resolve: { page: pageLayout('insights/visibility/listing-visibility') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
