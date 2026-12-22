import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * Who is behind a listing.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: 'seller-directory',
    title: 'Seller directory',
    resolve: { page: pageLayout('listing/sellers/seller-directory') },
    loadComponent: async () =>
      (await import('@marketplace/listing/sellers/feature-seller-directory'))
        .SellerDirectoryPage,
  },
  {
    path: ':id',
    title: 'Seller profile',
    resolve: { page: pageLayout('listing/sellers/seller-profile') },
    loadComponent: async () =>
      (await import('@marketplace/listing/sellers/feature-seller-profile'))
        .SellerProfilePage,
  },
];
