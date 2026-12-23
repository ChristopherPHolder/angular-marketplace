import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Refills that keep dealers from running out.
 * Only for people with `wholesale.stock-orders.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/stock-orders'),
      permissionGuard('wholesale.stock-orders.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Replenishment orders',
        resolve: {
          page: pageLayout('wholesale/stock-orders/replenishment-orders'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/stock-orders/feature-replenishment-orders'
            )
          ).ReplenishmentOrdersPage,
      },
      {
        path: 'replenishment-order/:id',
        title: 'Replenishment order',
        resolve: {
          page: pageLayout('wholesale/stock-orders/replenishment-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/stock-orders/feature-replenishment-order'
            )
          ).ReplenishmentOrderPage,
      },
      {
        path: 'set-auto-replenishment',
        title: 'Set auto replenishment',
        resolve: {
          page: pageLayout('wholesale/stock-orders/set-auto-replenishment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/stock-orders/feature-set-auto-replenishment'
            )
          ).SetAutoReplenishmentPage,
      },
      {
        path: 'dealer-stock-levels',
        title: 'Dealer stock levels',
        resolve: {
          page: pageLayout('wholesale/stock-orders/dealer-stock-levels'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/stock-orders/feature-dealer-stock-levels'
            )
          ).DealerStockLevelsPage,
      },
      {
        path: 'upload-dealer-stock',
        title: 'Upload dealer stock',
        resolve: {
          page: pageLayout('wholesale/stock-orders/upload-dealer-stock'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/stock-orders/feature-upload-dealer-stock'
            )
          ).UploadDealerStockPage,
      },
    ],
  },
];
