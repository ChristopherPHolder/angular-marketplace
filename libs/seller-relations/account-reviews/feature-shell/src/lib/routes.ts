import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Regular talks about how a seller is doing.
 * Only for people with `seller-relations.account-reviews.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/account-reviews'),
      permissionGuard('seller-relations.account-reviews.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Business reviews',
        resolve: {
          page: pageLayout('seller-relations/account-reviews/business-reviews'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/account-reviews/feature-business-reviews'
            )
          ).BusinessReviewsPage,
      },
      {
        path: 'business-review/:id',
        title: 'Business review',
        resolve: {
          page: pageLayout('seller-relations/account-reviews/business-review'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/account-reviews/feature-business-review'
            )
          ).BusinessReviewPage,
      },
      {
        path: 'plan-a-business-review',
        title: 'Plan a business review',
        resolve: {
          page: pageLayout(
            'seller-relations/account-reviews/plan-a-business-review',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/account-reviews/feature-plan-a-business-review'
            )
          ).PlanABusinessReviewPage,
      },
      {
        path: 'review-coverage',
        title: 'Review coverage',
        resolve: {
          page: pageLayout('seller-relations/account-reviews/review-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/account-reviews/feature-review-coverage'
            )
          ).ReviewCoveragePage,
      },
      {
        path: 'agree-actions',
        title: 'Agree actions',
        resolve: {
          page: pageLayout('seller-relations/account-reviews/agree-actions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/account-reviews/feature-agree-actions'
            )
          ).AgreeActionsPage,
      },
    ],
  },
];
