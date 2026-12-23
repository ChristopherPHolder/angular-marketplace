import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Whether everything runs.
 * Only for people with `operations.system.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.system.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Service status',
        resolve: { page: pageLayout('operations/system/service-status') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/system/feature-service-status'
            )
          ).ServiceStatusPage,
      },
      {
        path: 'background-jobs',
        title: 'Background jobs',
        resolve: { page: pageLayout('operations/system/background-jobs') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/system/feature-background-jobs'
            )
          ).BackgroundJobsPage,
      },
    ],
  },
];
