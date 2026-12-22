import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { DEMAND_FORECAST } from './reports';
/**
 * What people will want next.
 * Only for people with `insights.forecasts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/forecasts'),
      permissionGuard('insights.forecasts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: DEMAND_FORECAST.title,
        data: { report: DEMAND_FORECAST },
        resolve: { page: pageLayout('insights/forecasts/demand-forecast') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
