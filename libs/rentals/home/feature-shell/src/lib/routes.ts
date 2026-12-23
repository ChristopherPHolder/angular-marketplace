import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Everything that is rented out, from the request to the return.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My rentals',
        resolve: { page: pageLayout('rentals/home/my-rentals') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/home/feature-my-rentals'))
            .MyRentalsPage,
      },
      {
        path: 'rental-record/:id',
        title: 'Rental record',
        resolve: { page: pageLayout('rentals/home/rental-record') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/home/feature-rental-record'))
            .RentalRecordPage,
      },
      {
        path: 'start-a-rental',
        title: 'Start a rental',
        resolve: { page: pageLayout('rentals/home/start-a-rental') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/home/feature-start-a-rental'))
            .StartARentalPage,
      },
      {
        path: 'rental-desk',
        title: 'Rental desk',
        resolve: { page: pageLayout('rentals/home/rental-desk') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/home/feature-rental-desk'))
            .RentalDeskPage,
      },
      {
        path: 'extend-a-rental',
        title: 'Extend a rental',
        resolve: { page: pageLayout('rentals/home/extend-a-rental') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/home/feature-extend-a-rental'))
            .ExtendARentalPage,
      },
    ],
  },
];
