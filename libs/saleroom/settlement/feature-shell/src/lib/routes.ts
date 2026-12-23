import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * After the hammer.
 * Only for people with `saleroom.settlement.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/settlement'),
      permissionGuard('saleroom.settlement.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sale results',
        resolve: { page: pageLayout('saleroom/settlement/sale-results') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/settlement/feature-sale-results'
            )
          ).SaleResultsPage,
      },
      {
        path: 'settle-a-lot/:id',
        title: 'Settle a lot',
        resolve: { page: pageLayout('saleroom/settlement/settle-a-lot') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/settlement/feature-settle-a-lot'
            )
          ).SettleALotPage,
      },
    ],
  },
];
