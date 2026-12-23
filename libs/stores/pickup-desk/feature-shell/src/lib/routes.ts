import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Orders waiting to be fetched.
 * Only for people with `stores.pickup-desk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/pickup-desk'),
      permissionGuard('stores.pickup-desk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Orders to pick up',
        resolve: { page: pageLayout('stores/pickup-desk/orders-to-pick-up') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/pickup-desk/feature-orders-to-pick-up'
            )
          ).OrdersToPickUpPage,
      },
      {
        path: 'hand-over-an-order',
        title: 'Hand over an order',
        resolve: { page: pageLayout('stores/pickup-desk/hand-over-an-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/pickup-desk/feature-hand-over-an-order'
            )
          ).HandOverAnOrderPage,
      },
    ],
  },
];
