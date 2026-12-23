import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who stays.
 * Only for people with `analytics.cohorts.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('analytics.cohorts.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cohorts',
        resolve: { page: pageLayout('analytics/cohorts/cohorts') },
        loadComponent: async () =>
          (await import('@marketplace/analytics/cohorts/feature-cohorts'))
            .CohortsPage,
      },
    ],
  },
];
