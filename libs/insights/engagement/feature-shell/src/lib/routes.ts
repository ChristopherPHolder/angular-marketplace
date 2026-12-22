import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { ENGAGEMENT } from './reports';
/**
 * What people do on a listing.
 * Only for people with `insights.engagement.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/engagement'),
      permissionGuard('insights.engagement.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: ENGAGEMENT.title,
        data: { report: ENGAGEMENT },
        resolve: { page: pageLayout('insights/engagement/engagement') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
