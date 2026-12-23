import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What delivering costs.
 * Only for people with `fleet.costs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('fleet/costs'), permissionGuard('fleet.costs.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cost per delivery',
        resolve: { page: pageLayout('fleet/costs/cost-per-delivery') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/costs/feature-cost-per-delivery'))
            .CostPerDeliveryPage,
      },
    ],
  },
];
