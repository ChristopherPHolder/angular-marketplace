import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Looking at what comes back.
 * Only for people with `warehouse.returned-goods.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/returned-goods'),
      permissionGuard('warehouse.returned-goods.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Returned parcels',
        resolve: {
          page: pageLayout('warehouse/returned-goods/returned-parcels'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/returned-goods/feature-returned-parcels'
            )
          ).ReturnedParcelsPage,
      },
      {
        path: 'check-a-returned-item',
        title: 'Check a returned item',
        resolve: {
          page: pageLayout('warehouse/returned-goods/check-a-returned-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/returned-goods/feature-check-a-returned-item'
            )
          ).CheckAReturnedItemPage,
      },
    ],
  },
];
