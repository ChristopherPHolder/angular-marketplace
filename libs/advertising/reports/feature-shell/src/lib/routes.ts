import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Whether ads were worth it.
 * Only for people with `advertising.reports.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('advertising/reports'),
      permissionGuard('advertising.reports.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ad report',
        resolve: { page: pageLayout('advertising/reports/ad-report') },
        loadComponent: async () =>
          (await import('@marketplace/advertising/reports/feature-ad-report'))
            .AdReportPage,
      },
    ],
  },
];
