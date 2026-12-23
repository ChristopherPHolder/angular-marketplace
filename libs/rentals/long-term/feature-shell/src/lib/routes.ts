import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Rentals that last months, with a contract.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/long-term'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rental agreements',
        resolve: { page: pageLayout('rentals/long-term/rental-agreements') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/long-term/feature-rental-agreements'
            )
          ).RentalAgreementsPage,
      },
      {
        path: 'rental-agreement/:id',
        title: 'Rental agreement',
        resolve: { page: pageLayout('rentals/long-term/rental-agreement') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/long-term/feature-rental-agreement'
            )
          ).RentalAgreementPage,
      },
      {
        path: 'draft-a-long-rental',
        title: 'Draft a long rental',
        resolve: { page: pageLayout('rentals/long-term/draft-a-long-rental') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/long-term/feature-draft-a-long-rental'
            )
          ).DraftALongRentalPage,
      },
      {
        path: 'agreement-value',
        title: 'Agreement value',
        resolve: { page: pageLayout('rentals/long-term/agreement-value') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/long-term/feature-agreement-value'
            )
          ).AgreementValuePage,
      },
      {
        path: 'swap-an-asset',
        title: 'Swap an asset',
        resolve: { page: pageLayout('rentals/long-term/swap-an-asset') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/long-term/feature-swap-an-asset'))
            .SwapAnAssetPage,
      },
    ],
  },
];
