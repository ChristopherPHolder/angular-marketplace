import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What did not reach anybody.
 * Only for people with `fleet.failed-deliveries.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/failed-deliveries'),
      permissionGuard('fleet.failed-deliveries.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Failed deliveries',
        resolve: {
          page: pageLayout('fleet/failed-deliveries/failed-deliveries'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/failed-deliveries/feature-failed-deliveries'
            )
          ).FailedDeliveriesPage,
      },
      {
        path: 'try-again',
        title: 'Try again',
        resolve: { page: pageLayout('fleet/failed-deliveries/try-again') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/failed-deliveries/feature-try-again'
            )
          ).TryAgainPage,
      },
    ],
  },
];
