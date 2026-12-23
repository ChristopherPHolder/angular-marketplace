import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the rate cards of a page show.
 * Only for people with `shipping-desk.rate-cards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/rate-cards'),
      permissionGuard('shipping-desk.rate-cards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rate cards',
        resolve: { page: pageLayout('shipping-desk/rate-cards/rate-cards') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/rate-cards/feature-rate-cards'
            )
          ).RateCardsPage,
      },
      {
        path: 'rate-card/:id',
        title: 'Rate card',
        resolve: { page: pageLayout('shipping-desk/rate-cards/rate-card') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/rate-cards/feature-rate-card'
            )
          ).RateCardPage,
      },
      {
        path: 'upload-a-rate-card',
        title: 'Upload a rate card',
        resolve: {
          page: pageLayout('shipping-desk/rate-cards/upload-a-rate-card'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/rate-cards/feature-upload-a-rate-card'
            )
          ).UploadARateCardPage,
      },
      {
        path: 'rate-comparison',
        title: 'Rate comparison',
        resolve: {
          page: pageLayout('shipping-desk/rate-cards/rate-comparison'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/rate-cards/feature-rate-comparison'
            )
          ).RateComparisonPage,
      },
      {
        path: 'simulate-new-rates',
        title: 'Simulate new rates',
        resolve: {
          page: pageLayout('shipping-desk/rate-cards/simulate-new-rates'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/rate-cards/feature-simulate-new-rates'
            )
          ).SimulateNewRatesPage,
      },
    ],
  },
];
