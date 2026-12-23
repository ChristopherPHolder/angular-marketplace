import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Rentals that should be back and are not.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/late-returns'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Late rentals',
        resolve: { page: pageLayout('rentals/late-returns/late-rentals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/late-returns/feature-late-rentals'
            )
          ).LateRentalsPage,
      },
      {
        path: 'late-case/:id',
        title: 'Late case',
        resolve: { page: pageLayout('rentals/late-returns/late-case') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/late-returns/feature-late-case'))
            .LateCasePage,
      },
      {
        path: 'send-a-late-reminder',
        title: 'Send a late reminder',
        resolve: {
          page: pageLayout('rentals/late-returns/send-a-late-reminder'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/late-returns/feature-send-a-late-reminder'
            )
          ).SendALateReminderPage,
      },
      {
        path: 'lateness-trends',
        title: 'Lateness trends',
        resolve: { page: pageLayout('rentals/late-returns/lateness-trends') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/late-returns/feature-lateness-trends'
            )
          ).LatenessTrendsPage,
      },
      {
        path: 'waive-a-late-fee',
        title: 'Waive a late fee',
        resolve: { page: pageLayout('rentals/late-returns/waive-a-late-fee') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/late-returns/feature-waive-a-late-fee'
            )
          ).WaiveALateFeePage,
      },
    ],
  },
];
