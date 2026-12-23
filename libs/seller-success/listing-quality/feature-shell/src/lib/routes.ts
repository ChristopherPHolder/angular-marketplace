import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Making listings easier to find and buy.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/listing-quality'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Listings to improve',
        resolve: {
          page: pageLayout(
            'seller-success/listing-quality/listings-to-improve',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/listing-quality/feature-listings-to-improve'
            )
          ).ListingsToImprovePage,
      },
      {
        path: 'listing-diagnosis/:id',
        title: 'Listing diagnosis',
        resolve: {
          page: pageLayout('seller-success/listing-quality/listing-diagnosis'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/listing-quality/feature-listing-diagnosis'
            )
          ).ListingDiagnosisPage,
      },
      {
        path: 'fix-a-listing/:id',
        title: 'Fix a listing',
        resolve: {
          page: pageLayout('seller-success/listing-quality/fix-a-listing'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/listing-quality/feature-fix-a-listing'
            )
          ).FixAListingPage,
      },
      {
        path: 'quality-score',
        title: 'Quality score',
        resolve: {
          page: pageLayout('seller-success/listing-quality/quality-score'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/listing-quality/feature-quality-score'
            )
          ).QualityScorePage,
      },
      {
        path: 'rewrite-titles-in-bulk',
        title: 'Rewrite titles in bulk',
        resolve: {
          page: pageLayout(
            'seller-success/listing-quality/rewrite-titles-in-bulk',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/listing-quality/feature-rewrite-titles-in-bulk'
            )
          ).RewriteTitlesInBulkPage,
      },
    ],
  },
];
