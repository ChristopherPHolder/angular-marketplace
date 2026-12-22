import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { SUPPLY_AND_DEMAND } from './reports';
/**
 * Whether there is enough of everything.
 * Only for people with `analytics.supply.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.supply.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: SUPPLY_AND_DEMAND.title,
        data: { report: SUPPLY_AND_DEMAND },
        resolve: { page: pageLayout('analytics/supply/supply-and-demand') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
