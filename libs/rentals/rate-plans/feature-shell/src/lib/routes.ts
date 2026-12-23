import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What a day, a week and a month cost.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/rate-plans'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rental rates',
        resolve: { page: pageLayout('rentals/rate-plans/rental-rates') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/rate-plans/feature-rental-rates'))
            .RentalRatesPage,
      },
      {
        path: 'rental-rate/:id',
        title: 'Rental rate',
        resolve: { page: pageLayout('rentals/rate-plans/rental-rate') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/rate-plans/feature-rental-rate'))
            .RentalRatePage,
      },
      {
        path: 'create-a-rental-rate',
        title: 'Create a rental rate',
        resolve: {
          page: pageLayout('rentals/rate-plans/create-a-rental-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/rate-plans/feature-create-a-rental-rate'
            )
          ).CreateARentalRatePage,
      },
      {
        path: 'rate-performance',
        title: 'Rate performance',
        resolve: { page: pageLayout('rentals/rate-plans/rate-performance') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/rate-plans/feature-rate-performance'
            )
          ).RatePerformancePage,
      },
      {
        path: 'add-seasonal-prices',
        title: 'Add seasonal prices',
        resolve: { page: pageLayout('rentals/rate-plans/add-seasonal-prices') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/rate-plans/feature-add-seasonal-prices'
            )
          ).AddSeasonalPricesPage,
      },
    ],
  },
];
