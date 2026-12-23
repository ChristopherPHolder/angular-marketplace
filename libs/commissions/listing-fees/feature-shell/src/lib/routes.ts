import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What sellers pay to list.
 * Only for people with `commissions.listing-fees.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/listing-fees'),
      permissionGuard('commissions.listing-fees.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Listing fees',
        resolve: { page: pageLayout('commissions/listing-fees/listing-fees') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/listing-fees/feature-listing-fees'
            )
          ).ListingFeesPage,
      },
      {
        path: 'listing-fee/:id',
        title: 'Listing fee',
        resolve: { page: pageLayout('commissions/listing-fees/listing-fee') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/listing-fees/feature-listing-fee'
            )
          ).ListingFeePage,
      },
      {
        path: 'set-a-listing-fee',
        title: 'Set a listing fee',
        resolve: {
          page: pageLayout('commissions/listing-fees/set-a-listing-fee'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/listing-fees/feature-set-a-listing-fee'
            )
          ).SetAListingFeePage,
      },
      {
        path: 'fee-revenue',
        title: 'Fee revenue',
        resolve: { page: pageLayout('commissions/listing-fees/fee-revenue') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/listing-fees/feature-fee-revenue'
            )
          ).FeeRevenuePage,
      },
      {
        path: 'refund-a-fee',
        title: 'Refund a fee',
        resolve: { page: pageLayout('commissions/listing-fees/refund-a-fee') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/listing-fees/feature-refund-a-fee'
            )
          ).RefundAFeePage,
      },
    ],
  },
];
