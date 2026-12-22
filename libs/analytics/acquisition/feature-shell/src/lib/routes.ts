import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { ACQUISITION, ACQUISITION_CHANNEL } from './reports';
/**
 * Where people come from.
 * Only for people with `analytics.acquisition.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.acquisition.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: ACQUISITION.title,
        data: { report: ACQUISITION },
        resolve: { page: pageLayout('analytics/acquisition/acquisition') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
      {
        path: 'acquisition-channel/:id',
        title: ACQUISITION_CHANNEL.title,
        data: { report: ACQUISITION_CHANNEL },
        resolve: {
          page: pageLayout('analytics/acquisition/acquisition-channel'),
        },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
