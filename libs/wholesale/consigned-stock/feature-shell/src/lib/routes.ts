import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Goods that sit with dealers but are still ours.
 * Only for people with `wholesale.consigned-stock.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/consigned-stock'),
      permissionGuard('wholesale.consigned-stock.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stock at dealers',
        resolve: {
          page: pageLayout('wholesale/consigned-stock/stock-at-dealers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/consigned-stock/feature-stock-at-dealers'
            )
          ).StockAtDealersPage,
      },
      {
        path: 'dealer-consignment/:id',
        title: 'Dealer consignment',
        resolve: {
          page: pageLayout('wholesale/consigned-stock/dealer-consignment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/consigned-stock/feature-dealer-consignment'
            )
          ).DealerConsignmentPage,
      },
      {
        path: 'place-consigned-stock',
        title: 'Place consigned stock',
        resolve: {
          page: pageLayout('wholesale/consigned-stock/place-consigned-stock'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/consigned-stock/feature-place-consigned-stock'
            )
          ).PlaceConsignedStockPage,
      },
      {
        path: 'consignment-turnover',
        title: 'Consignment turnover',
        resolve: {
          page: pageLayout('wholesale/consigned-stock/consignment-turnover'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/consigned-stock/feature-consignment-turnover'
            )
          ).ConsignmentTurnoverPage,
      },
      {
        path: 'report-consigned-sales',
        title: 'Report consigned sales',
        resolve: {
          page: pageLayout('wholesale/consigned-stock/report-consigned-sales'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/consigned-stock/feature-report-consigned-sales'
            )
          ).ReportConsignedSalesPage,
      },
    ],
  },
];
