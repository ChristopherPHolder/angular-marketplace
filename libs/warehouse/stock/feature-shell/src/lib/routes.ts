import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How much there is of everything.
 * Only for people with `warehouse.stock.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/stock'),
      permissionGuard('warehouse.stock.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stock',
        resolve: { page: pageLayout('warehouse/stock/stock') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/stock/feature-stock'))
            .StockPage,
      },
      {
        path: 'stock-item/:id',
        title: 'Stock item',
        resolve: { page: pageLayout('warehouse/stock/stock-item') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/stock/feature-stock-item'))
            .StockItemPage,
      },
      {
        path: 'correct-the-stock',
        title: 'Correct the stock',
        resolve: { page: pageLayout('warehouse/stock/correct-the-stock') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/stock/feature-correct-the-stock'
            )
          ).CorrectTheStockPage,
      },
    ],
  },
];
