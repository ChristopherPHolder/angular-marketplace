import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { TRAFFIC } from './reports';
/**
 * Who comes by.
 * Only for people with `insights.traffic.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/traffic'),
      permissionGuard('insights.traffic.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: TRAFFIC.title,
        data: { report: TRAFFIC },
        resolve: { page: pageLayout('insights/traffic/traffic') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
      {
        path: 'traffic-sources',
        title: 'Traffic sources',
        resolve: { page: pageLayout('insights/traffic/traffic-sources') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/traffic/feature-traffic-sources'
            )
          ).TrafficSourcesPage,
      },
    ],
  },
];
