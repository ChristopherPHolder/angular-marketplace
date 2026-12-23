import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Deliveries of the day.
 * Only for people with `fleet.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('fleet/today'), permissionGuard('fleet.today.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Deliveries today',
        resolve: { page: pageLayout('fleet/today/deliveries-today') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/today/feature-deliveries-today'))
            .DeliveriesTodayPage,
      },
    ],
  },
];
