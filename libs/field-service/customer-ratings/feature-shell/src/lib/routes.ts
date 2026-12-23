import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What customers thought of the visit.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/customer-ratings'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Visit ratings',
        resolve: {
          page: pageLayout('field-service/customer-ratings/visit-ratings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/customer-ratings/feature-visit-ratings'
            )
          ).VisitRatingsPage,
      },
      {
        path: 'visit-rating/:id',
        title: 'Visit rating',
        resolve: {
          page: pageLayout('field-service/customer-ratings/visit-rating'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/customer-ratings/feature-visit-rating'
            )
          ).VisitRatingPage,
      },
      {
        path: 'rate-a-visit',
        title: 'Rate a visit',
        resolve: {
          page: pageLayout('field-service/customer-ratings/rate-a-visit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/customer-ratings/feature-rate-a-visit'
            )
          ).RateAVisitPage,
      },
      {
        path: 'rating-trends',
        title: 'Rating trends',
        resolve: {
          page: pageLayout('field-service/customer-ratings/rating-trends'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/customer-ratings/feature-rating-trends'
            )
          ).RatingTrendsPage,
      },
      {
        path: 'answer-a-rating',
        title: 'Answer a rating',
        resolve: {
          page: pageLayout('field-service/customer-ratings/answer-a-rating'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/customer-ratings/feature-answer-a-rating'
            )
          ).AnswerARatingPage,
      },
    ],
  },
];
