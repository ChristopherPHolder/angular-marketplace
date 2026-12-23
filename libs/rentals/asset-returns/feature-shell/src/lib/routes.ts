import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Checking assets back in and getting them ready.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/asset-returns'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Assets to check in',
        resolve: {
          page: pageLayout('rentals/asset-returns/assets-to-check-in'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/asset-returns/feature-assets-to-check-in'
            )
          ).AssetsToCheckInPage,
      },
      {
        path: 'check-in-record/:id',
        title: 'Check-in record',
        resolve: { page: pageLayout('rentals/asset-returns/check-in-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/asset-returns/feature-check-in-record'
            )
          ).CheckInRecordPage,
      },
      {
        path: 'check-in-an-asset',
        title: 'Check in an asset',
        resolve: {
          page: pageLayout('rentals/asset-returns/check-in-an-asset'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/asset-returns/feature-check-in-an-asset'
            )
          ).CheckInAnAssetPage,
      },
      {
        path: 'turnaround-time',
        title: 'Turnaround time',
        resolve: { page: pageLayout('rentals/asset-returns/turnaround-time') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/asset-returns/feature-turnaround-time'
            )
          ).TurnaroundTimePage,
      },
      {
        path: 'schedule-cleaning',
        title: 'Schedule cleaning',
        resolve: {
          page: pageLayout('rentals/asset-returns/schedule-cleaning'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/asset-returns/feature-schedule-cleaning'
            )
          ).ScheduleCleaningPage,
      },
    ],
  },
];
