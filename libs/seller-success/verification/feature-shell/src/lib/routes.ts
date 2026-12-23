import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Proving who you are before you get paid.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/verification'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Verification steps',
        resolve: {
          page: pageLayout('seller-success/verification/verification-steps'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/verification/feature-verification-steps'
            )
          ).VerificationStepsPage,
      },
      {
        path: 'verification-step/:id',
        title: 'Verification step',
        resolve: {
          page: pageLayout('seller-success/verification/verification-step'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/verification/feature-verification-step'
            )
          ).VerificationStepPage,
      },
      {
        path: 'submit-business-proof',
        title: 'Submit business proof',
        resolve: {
          page: pageLayout('seller-success/verification/submit-business-proof'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/verification/feature-submit-business-proof'
            )
          ).SubmitBusinessProofPage,
      },
      {
        path: 'verification-progress',
        title: 'Verification progress',
        resolve: {
          page: pageLayout('seller-success/verification/verification-progress'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/verification/feature-verification-progress'
            )
          ).VerificationProgressPage,
      },
      {
        path: 'update-ownership-details',
        title: 'Update ownership details',
        resolve: {
          page: pageLayout(
            'seller-success/verification/update-ownership-details',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/verification/feature-update-ownership-details'
            )
          ).UpdateOwnershipDetailsPage,
      },
    ],
  },
];
