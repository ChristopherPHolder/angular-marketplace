import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Making sure the renter may drive or operate it.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/renter-checks'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Renter checks',
        resolve: { page: pageLayout('rentals/renter-checks/renter-checks') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/renter-checks/feature-renter-checks'
            )
          ).RenterChecksPage,
      },
      {
        path: 'renter-check/:id',
        title: 'Renter check',
        resolve: { page: pageLayout('rentals/renter-checks/renter-check') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/renter-checks/feature-renter-check'
            )
          ).RenterCheckPage,
      },
      {
        path: 'submit-renter-documents',
        title: 'Submit renter documents',
        resolve: {
          page: pageLayout('rentals/renter-checks/submit-renter-documents'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/renter-checks/feature-submit-renter-documents'
            )
          ).SubmitRenterDocumentsPage,
      },
      {
        path: 'approval-rates',
        title: 'Approval rates',
        resolve: { page: pageLayout('rentals/renter-checks/approval-rates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/renter-checks/feature-approval-rates'
            )
          ).ApprovalRatesPage,
      },
      {
        path: 'set-renter-requirements',
        title: 'Set renter requirements',
        resolve: {
          page: pageLayout('rentals/renter-checks/set-renter-requirements'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/renter-checks/feature-set-renter-requirements'
            )
          ).SetRenterRequirementsPage,
      },
    ],
  },
];
