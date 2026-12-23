import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The things that can be rented, and how busy they are.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/fleet-of-assets'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rentable assets',
        resolve: {
          page: pageLayout('rentals/fleet-of-assets/rentable-assets'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/fleet-of-assets/feature-rentable-assets'
            )
          ).RentableAssetsPage,
      },
      {
        path: 'rentable-asset/:id',
        title: 'Rentable asset',
        resolve: { page: pageLayout('rentals/fleet-of-assets/rentable-asset') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/fleet-of-assets/feature-rentable-asset'
            )
          ).RentableAssetPage,
      },
      {
        path: 'add-a-rentable-asset',
        title: 'Add a rentable asset',
        resolve: {
          page: pageLayout('rentals/fleet-of-assets/add-a-rentable-asset'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/fleet-of-assets/feature-add-a-rentable-asset'
            )
          ).AddARentableAssetPage,
      },
      {
        path: 'utilisation',
        title: 'Utilisation',
        resolve: { page: pageLayout('rentals/fleet-of-assets/utilisation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/fleet-of-assets/feature-utilisation'
            )
          ).UtilisationPage,
      },
      {
        path: 'set-maintenance-buffers',
        title: 'Set maintenance buffers',
        resolve: {
          page: pageLayout('rentals/fleet-of-assets/set-maintenance-buffers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/fleet-of-assets/feature-set-maintenance-buffers'
            )
          ).SetMaintenanceBuffersPage,
      },
    ],
  },
];
