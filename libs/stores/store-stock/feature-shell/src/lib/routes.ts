import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a store has on hand.
 * Only for people with `stores.store-stock.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/store-stock'),
      permissionGuard('stores.store-stock.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stock in this store',
        resolve: { page: pageLayout('stores/store-stock/stock-in-this-store') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/store-stock/feature-stock-in-this-store'
            )
          ).StockInThisStorePage,
      },
      {
        path: 'ask-another-store',
        title: 'Ask another store',
        resolve: { page: pageLayout('stores/store-stock/ask-another-store') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/store-stock/feature-ask-another-store'
            )
          ).AskAnotherStorePage,
      },
    ],
  },
];
