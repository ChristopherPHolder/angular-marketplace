import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What has been ordered.
 * Only for people with `purchasing.purchase-orders.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/purchase-orders'),
      permissionGuard('purchasing.purchase-orders.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Purchase orders',
        resolve: {
          page: pageLayout('purchasing/purchase-orders/purchase-orders'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/purchase-orders/feature-purchase-orders'
            )
          ).PurchaseOrdersPage,
      },
      {
        path: 'purchase-order/:id',
        title: 'Purchase order',
        resolve: {
          page: pageLayout('purchasing/purchase-orders/purchase-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/purchase-orders/feature-purchase-order'
            )
          ).PurchaseOrderPage,
      },
      {
        path: 'order-goods',
        title: 'Order goods',
        resolve: { page: pageLayout('purchasing/purchase-orders/order-goods') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/purchase-orders/feature-order-goods'
            )
          ).OrderGoodsPage,
      },
    ],
  },
];
