import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Paying for reductions elsewhere, after our own.
 * Only for people with `sustainability.offsets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/offsets'),
      permissionGuard('sustainability.offsets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Offset purchases',
        resolve: {
          page: pageLayout('sustainability/offsets/offset-purchases'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/offsets/feature-offset-purchases'
            )
          ).OffsetPurchasesPage,
      },
      {
        path: 'offset-purchase/:id',
        title: 'Offset purchase',
        resolve: { page: pageLayout('sustainability/offsets/offset-purchase') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/offsets/feature-offset-purchase'
            )
          ).OffsetPurchasePage,
      },
      {
        path: 'buy-offsets',
        title: 'Buy offsets',
        resolve: { page: pageLayout('sustainability/offsets/buy-offsets') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/offsets/feature-buy-offsets'
            )
          ).BuyOffsetsPage,
      },
      {
        path: 'offset-balance',
        title: 'Offset balance',
        resolve: { page: pageLayout('sustainability/offsets/offset-balance') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/offsets/feature-offset-balance'
            )
          ).OffsetBalancePage,
      },
      {
        path: 'retire-offsets',
        title: 'Retire offsets',
        resolve: { page: pageLayout('sustainability/offsets/retire-offsets') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/offsets/feature-retire-offsets'
            )
          ).RetireOffsetsPage,
      },
    ],
  },
];
