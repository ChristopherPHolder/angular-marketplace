import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sales by auction.
 * Only for people with `saleroom.sales.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/sales'),
      permissionGuard('saleroom.sales.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Auction sales',
        resolve: { page: pageLayout('saleroom/sales/auction-sales') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/sales/feature-auction-sales'))
            .AuctionSalesPage,
      },
      {
        path: 'auction-sale/:id',
        title: 'Auction sale',
        resolve: { page: pageLayout('saleroom/sales/auction-sale') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/sales/feature-auction-sale'))
            .AuctionSalePage,
      },
      {
        path: 'plan-a-sale',
        title: 'Plan a sale',
        resolve: { page: pageLayout('saleroom/sales/plan-a-sale') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/sales/feature-plan-a-sale'))
            .PlanASalePage,
      },
    ],
  },
];
