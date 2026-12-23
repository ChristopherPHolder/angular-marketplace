import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Putting goods into parcels.
 * Only for people with `warehouse.packing.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/packing'),
      permissionGuard('warehouse.packing.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Orders to pack',
        resolve: { page: pageLayout('warehouse/packing/orders-to-pack') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/packing/feature-orders-to-pack'
            )
          ).OrdersToPackPage,
      },
      {
        path: 'pack-an-order',
        title: 'Pack an order',
        resolve: { page: pageLayout('warehouse/packing/pack-an-order') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/packing/feature-pack-an-order'))
            .PackAnOrderPage,
      },
    ],
  },
];
