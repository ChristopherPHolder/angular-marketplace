import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Counting what is really there.
 * Only for people with `warehouse.stocktaking.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/stocktaking'),
      permissionGuard('warehouse.stocktaking.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stock counts',
        resolve: { page: pageLayout('warehouse/stocktaking/stock-counts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/stocktaking/feature-stock-counts'
            )
          ).StockCountsPage,
      },
      {
        path: 'count-a-place',
        title: 'Count a place',
        resolve: { page: pageLayout('warehouse/stocktaking/count-a-place') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/stocktaking/feature-count-a-place'
            )
          ).CountAPlacePage,
      },
      {
        path: 'count-differences',
        title: 'Count differences',
        resolve: {
          page: pageLayout('warehouse/stocktaking/count-differences'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/stocktaking/feature-count-differences'
            )
          ).CountDifferencesPage,
      },
    ],
  },
];
