import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Checking now and then who still needs what.
 * Only for people with `identity.access-reviews.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/access-reviews'),
      permissionGuard('identity.access-reviews.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Review campaigns',
        resolve: {
          page: pageLayout('identity/access-reviews/review-campaigns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-reviews/feature-review-campaigns'
            )
          ).ReviewCampaignsPage,
      },
      {
        path: 'review-campaign/:id',
        title: 'Review campaign',
        resolve: {
          page: pageLayout('identity/access-reviews/review-campaign'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-reviews/feature-review-campaign'
            )
          ).ReviewCampaignPage,
      },
      {
        path: 'start-an-access-review',
        title: 'Start an access review',
        resolve: {
          page: pageLayout('identity/access-reviews/start-an-access-review'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-reviews/feature-start-an-access-review'
            )
          ).StartAnAccessReviewPage,
      },
      {
        path: 'certification-progress',
        title: 'Certification progress',
        resolve: {
          page: pageLayout('identity/access-reviews/certification-progress'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-reviews/feature-certification-progress'
            )
          ).CertificationProgressPage,
      },
      {
        path: 'revoke-in-a-review',
        title: 'Revoke in a review',
        resolve: {
          page: pageLayout('identity/access-reviews/revoke-in-a-review'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-reviews/feature-revoke-in-a-review'
            )
          ).RevokeInAReviewPage,
      },
    ],
  },
];
