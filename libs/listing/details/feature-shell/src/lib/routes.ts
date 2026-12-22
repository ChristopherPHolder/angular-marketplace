import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * One listing, with everything that helps to decide.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: 'listing-preview/:id',
    title: 'Listing preview',
    resolve: { page: pageLayout('listing/details/listing-preview') },
    loadComponent: async () =>
      (await import('@marketplace/listing/details/feature-listing-preview'))
        .ListingPreviewPage,
  },
  {
    path: ':id',
    title: 'Listing details',
    resolve: { page: pageLayout('listing/details/listing-details') },
    loadComponent: async () =>
      (await import('@marketplace/listing/details/feature-listing-details'))
        .ListingDetailsPage,
  },
];
