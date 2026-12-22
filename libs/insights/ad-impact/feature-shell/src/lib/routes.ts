import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { AD_IMPACT } from './reports';
/**
 * What ads bring.
 * Only for people with `insights.ad-impact.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/ad-impact'),
      permissionGuard('insights.ad-impact.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: AD_IMPACT.title,
        data: { report: AD_IMPACT },
        resolve: { page: pageLayout('insights/ad-impact/ad-impact') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
