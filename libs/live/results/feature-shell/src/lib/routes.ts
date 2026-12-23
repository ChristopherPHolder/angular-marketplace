import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How shows sell.
 * Only for people with `live.results.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('live/results'),
      permissionGuard('live.results.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Show results',
        resolve: { page: pageLayout('live/results/show-results') },
        loadComponent: async () =>
          (await import('@marketplace/live/results/feature-show-results'))
            .ShowResultsPage,
      },
    ],
  },
];
