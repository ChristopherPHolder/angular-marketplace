import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What buyers say afterwards.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('listing/reviews')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'All reviews',
        resolve: { page: pageLayout('listing/reviews/all-reviews') },
        loadComponent: async () =>
          (await import('@marketplace/listing/reviews/feature-all-reviews'))
            .AllReviewsPage,
      },
      {
        path: 'write-a-review',
        title: 'Write a review',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('listing/reviews/write-a-review') },
        loadComponent: async () =>
          (await import('@marketplace/listing/reviews/feature-write-a-review'))
            .WriteAReviewPage,
      },
    ],
  },
];
