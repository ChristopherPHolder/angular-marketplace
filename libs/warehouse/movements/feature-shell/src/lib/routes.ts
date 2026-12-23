import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Every time something changes its place.
 * Only for people with `warehouse.movements.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/movements'),
      permissionGuard('warehouse.movements.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stock movements',
        resolve: { page: pageLayout('warehouse/movements/stock-movements') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/movements/feature-stock-movements'
            )
          ).StockMovementsPage,
      },
      {
        path: 'move-goods',
        title: 'Move goods',
        resolve: { page: pageLayout('warehouse/movements/move-goods') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/movements/feature-move-goods'))
            .MoveGoodsPage,
      },
    ],
  },
];
