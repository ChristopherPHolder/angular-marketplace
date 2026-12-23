import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Reviews that may not be honest.
 * Only for people with `trust-safety.review-integrity.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/review-integrity'),
      permissionGuard('trust-safety.review-integrity.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Suspect reviews',
        resolve: {
          page: pageLayout('trust-safety/review-integrity/suspect-reviews'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/review-integrity/feature-suspect-reviews'
            )
          ).SuspectReviewsPage,
      },
      {
        path: 'suspect-review/:id',
        title: 'Suspect review',
        resolve: {
          page: pageLayout('trust-safety/review-integrity/suspect-review'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/review-integrity/feature-suspect-review'
            )
          ).SuspectReviewPage,
      },
      {
        path: 'remove-a-review',
        title: 'Remove a review',
        resolve: {
          page: pageLayout('trust-safety/review-integrity/remove-a-review'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/review-integrity/feature-remove-a-review'
            )
          ).RemoveAReviewPage,
      },
      {
        path: 'review-manipulation',
        title: 'Review manipulation',
        resolve: {
          page: pageLayout('trust-safety/review-integrity/review-manipulation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/review-integrity/feature-review-manipulation'
            )
          ).ReviewManipulationPage,
      },
      {
        path: 'explain-a-removal',
        title: 'Explain a removal',
        resolve: {
          page: pageLayout('trust-safety/review-integrity/explain-a-removal'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/review-integrity/feature-explain-a-removal'
            )
          ).ExplainARemovalPage,
      },
    ],
  },
];
