import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When buyers can ask for delivery.
 * Only for people with `fleet.time-windows.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/time-windows'),
      permissionGuard('fleet.time-windows.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Time windows',
        resolve: { page: pageLayout('fleet/time-windows/time-windows') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/time-windows/feature-time-windows'))
            .TimeWindowsPage,
      },
      {
        path: 'edit-time-windows',
        title: 'Edit time windows',
        resolve: { page: pageLayout('fleet/time-windows/edit-time-windows') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/time-windows/feature-edit-time-windows'
            )
          ).EditTimeWindowsPage,
      },
    ],
  },
];
