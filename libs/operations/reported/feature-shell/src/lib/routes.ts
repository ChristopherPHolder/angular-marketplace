import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What people report, and what is done about it.
 * Only for people with `operations.reported.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.reported.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Reports',
        resolve: { page: pageLayout('operations/reported/reports') },
        loadComponent: async () =>
          (await import('@marketplace/operations/reported/feature-reports'))
            .ReportsPage,
      },
      {
        path: 'report/:id',
        title: 'Report',
        resolve: { page: pageLayout('operations/reported/report') },
        loadComponent: async () =>
          (await import('@marketplace/operations/reported/feature-report'))
            .ReportPage,
      },
    ],
  },
];
