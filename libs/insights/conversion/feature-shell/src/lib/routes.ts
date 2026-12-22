import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { SALES_FUNNEL, DROP_OFF } from './reports';
/**
 * How many visitors buy.
 * Only for people with `insights.conversion.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/conversion'),
      permissionGuard('insights.conversion.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: SALES_FUNNEL.title,
        data: { report: SALES_FUNNEL },
        resolve: { page: pageLayout('insights/conversion/sales-funnel') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
      {
        path: 'drop-off',
        title: DROP_OFF.title,
        data: { report: DROP_OFF },
        resolve: { page: pageLayout('insights/conversion/drop-off') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
