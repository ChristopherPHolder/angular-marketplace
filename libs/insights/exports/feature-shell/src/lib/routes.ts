import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Numbers to take away.
 * Only for people with `insights.exports.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/exports'),
      permissionGuard('insights.exports.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Exports',
        resolve: { page: pageLayout('insights/exports/exports') },
        loadComponent: async () =>
          (await import('@marketplace/insights/exports/feature-exports'))
            .ExportsPage,
      },
      {
        path: 'scheduled-exports',
        title: 'Scheduled exports',
        resolve: { page: pageLayout('insights/exports/scheduled-exports') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/exports/feature-scheduled-exports'
            )
          ).ScheduledExportsPage,
      },
    ],
  },
];
