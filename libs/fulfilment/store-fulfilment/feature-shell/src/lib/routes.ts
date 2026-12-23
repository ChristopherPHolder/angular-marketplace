import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the store fulfilment of a page show.
 * Only for people with `fulfilment.store-fulfilment.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/store-fulfilment'),
      permissionGuard('fulfilment.store-fulfilment.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Store orders',
        resolve: {
          page: pageLayout('fulfilment/store-fulfilment/store-orders'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/store-fulfilment/feature-store-orders'
            )
          ).StoreOrdersPage,
      },
      {
        path: 'store-order/:id',
        title: 'Store order',
        resolve: {
          page: pageLayout('fulfilment/store-fulfilment/store-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/store-fulfilment/feature-store-order'
            )
          ).StoreOrderPage,
      },
      {
        path: 'reject-a-store-order',
        title: 'Reject a store order',
        resolve: {
          page: pageLayout('fulfilment/store-fulfilment/reject-a-store-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/store-fulfilment/feature-reject-a-store-order'
            )
          ).RejectAStoreOrderPage,
      },
      {
        path: 'store-performance',
        title: 'Store performance',
        resolve: {
          page: pageLayout('fulfilment/store-fulfilment/store-performance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/store-fulfilment/feature-store-performance'
            )
          ).StorePerformancePage,
      },
      {
        path: 'hand-over-to-a-courier',
        title: 'Hand over to a courier',
        resolve: {
          page: pageLayout(
            'fulfilment/store-fulfilment/hand-over-to-a-courier',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/store-fulfilment/feature-hand-over-to-a-courier'
            )
          ).HandOverToACourierPage,
      },
    ],
  },
];
