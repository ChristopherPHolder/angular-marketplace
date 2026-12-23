import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Listings stopped before buyers saw them.
 * Only for people with `trust-safety.listing-screening.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/listing-screening'),
      permissionGuard('trust-safety.listing-screening.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Screened listings',
        resolve: {
          page: pageLayout('trust-safety/listing-screening/screened-listings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/listing-screening/feature-screened-listings'
            )
          ).ScreenedListingsPage,
      },
      {
        path: 'screening-hit/:id',
        title: 'Screening hit',
        resolve: {
          page: pageLayout('trust-safety/listing-screening/screening-hit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/listing-screening/feature-screening-hit'
            )
          ).ScreeningHitPage,
      },
      {
        path: 'write-a-screening-rule',
        title: 'Write a screening rule',
        resolve: {
          page: pageLayout(
            'trust-safety/listing-screening/write-a-screening-rule',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/listing-screening/feature-write-a-screening-rule'
            )
          ).WriteAScreeningRulePage,
      },
      {
        path: 'screening-accuracy',
        title: 'Screening accuracy',
        resolve: {
          page: pageLayout('trust-safety/listing-screening/screening-accuracy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/listing-screening/feature-screening-accuracy'
            )
          ).ScreeningAccuracyPage,
      },
      {
        path: 'add-a-banned-term',
        title: 'Add a banned term',
        resolve: {
          page: pageLayout('trust-safety/listing-screening/add-a-banned-term'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/listing-screening/feature-add-a-banned-term'
            )
          ).AddABannedTermPage,
      },
    ],
  },
];
