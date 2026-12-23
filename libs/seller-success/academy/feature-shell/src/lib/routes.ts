import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Learning to sell better.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/academy'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller lessons',
        resolve: { page: pageLayout('seller-success/academy/seller-lessons') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/academy/feature-seller-lessons'
            )
          ).SellerLessonsPage,
      },
      {
        path: 'seller-lesson/:id',
        title: 'Seller lesson',
        resolve: { page: pageLayout('seller-success/academy/seller-lesson') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/academy/feature-seller-lesson'
            )
          ).SellerLessonPage,
      },
      {
        path: 'book-a-coaching-call',
        title: 'Book a coaching call',
        resolve: {
          page: pageLayout('seller-success/academy/book-a-coaching-call'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/academy/feature-book-a-coaching-call'
            )
          ).BookACoachingCallPage,
      },
      {
        path: 'learning-progress',
        title: 'Learning progress',
        resolve: {
          page: pageLayout('seller-success/academy/learning-progress'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/academy/feature-learning-progress'
            )
          ).LearningProgressPage,
      },
      {
        path: 'rate-a-lesson',
        title: 'Rate a lesson',
        resolve: { page: pageLayout('seller-success/academy/rate-a-lesson') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/academy/feature-rate-a-lesson'
            )
          ).RateALessonPage,
      },
    ],
  },
];
