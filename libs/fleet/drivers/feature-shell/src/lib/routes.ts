import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * People who drive for you.
 * Only for people with `fleet.drivers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/drivers'),
      permissionGuard('fleet.drivers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Drivers',
        resolve: { page: pageLayout('fleet/drivers/drivers') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/drivers/feature-drivers'))
            .DriversPage,
      },
      {
        path: 'driver/:id',
        title: 'Driver',
        resolve: { page: pageLayout('fleet/drivers/driver') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/drivers/feature-driver'))
            .DriverPage,
      },
    ],
  },
];
