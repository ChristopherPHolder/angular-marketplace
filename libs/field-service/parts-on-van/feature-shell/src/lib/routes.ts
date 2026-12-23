import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What each van carries.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/parts-on-van'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Van stock',
        resolve: { page: pageLayout('field-service/parts-on-van/van-stock') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/parts-on-van/feature-van-stock'
            )
          ).VanStockPage,
      },
      {
        path: 'van-stock-record/:id',
        title: 'Van stock record',
        resolve: {
          page: pageLayout('field-service/parts-on-van/van-stock-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/parts-on-van/feature-van-stock-record'
            )
          ).VanStockRecordPage,
      },
      {
        path: 'restock-a-van',
        title: 'Restock a van',
        resolve: {
          page: pageLayout('field-service/parts-on-van/restock-a-van'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/parts-on-van/feature-restock-a-van'
            )
          ).RestockAVanPage,
      },
      {
        path: 'parts-usage',
        title: 'Parts usage',
        resolve: { page: pageLayout('field-service/parts-on-van/parts-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/parts-on-van/feature-parts-usage'
            )
          ).PartsUsagePage,
      },
      {
        path: 'transfer-parts',
        title: 'Transfer parts',
        resolve: {
          page: pageLayout('field-service/parts-on-van/transfer-parts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/parts-on-van/feature-transfer-parts'
            )
          ).TransferPartsPage,
      },
    ],
  },
];
