import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Recording what actually arrived.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/goods-receipt'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Expected receipts',
        resolve: {
          page: pageLayout('procurement/goods-receipt/expected-receipts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/goods-receipt/feature-expected-receipts'
            )
          ).ExpectedReceiptsPage,
      },
      {
        path: 'goods-receipt/:id',
        title: 'Goods receipt',
        resolve: {
          page: pageLayout('procurement/goods-receipt/goods-receipt'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/goods-receipt/feature-goods-receipt'
            )
          ).GoodsReceiptPage,
      },
      {
        path: 'record-a-receipt',
        title: 'Record a receipt',
        resolve: {
          page: pageLayout('procurement/goods-receipt/record-a-receipt'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/goods-receipt/feature-record-a-receipt'
            )
          ).RecordAReceiptPage,
      },
      {
        path: 'receiving-accuracy',
        title: 'Receiving accuracy',
        resolve: {
          page: pageLayout('procurement/goods-receipt/receiving-accuracy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/goods-receipt/feature-receiving-accuracy'
            )
          ).ReceivingAccuracyPage,
      },
      {
        path: 'report-a-short-delivery',
        title: 'Report a short delivery',
        resolve: {
          page: pageLayout('procurement/goods-receipt/report-a-short-delivery'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/goods-receipt/feature-report-a-short-delivery'
            )
          ).ReportAShortDeliveryPage,
      },
    ],
  },
];
