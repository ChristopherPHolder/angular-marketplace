import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Pictures that show goods truthfully.
 * Only for people with `quality.photo-standards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/photo-standards'),
      permissionGuard('quality.photo-standards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Photo reviews',
        resolve: { page: pageLayout('quality/photo-standards/photo-reviews') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/photo-standards/feature-photo-reviews'
            )
          ).PhotoReviewsPage,
      },
      {
        path: 'photo-review/:id',
        title: 'Photo review',
        resolve: { page: pageLayout('quality/photo-standards/photo-review') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/photo-standards/feature-photo-review'
            )
          ).PhotoReviewPage,
      },
      {
        path: 'set-photo-guidelines',
        title: 'Set photo guidelines',
        resolve: {
          page: pageLayout('quality/photo-standards/set-photo-guidelines'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/photo-standards/feature-set-photo-guidelines'
            )
          ).SetPhotoGuidelinesPage,
      },
      {
        path: 'photo-compliance',
        title: 'Photo compliance',
        resolve: {
          page: pageLayout('quality/photo-standards/photo-compliance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/photo-standards/feature-photo-compliance'
            )
          ).PhotoCompliancePage,
      },
      {
        path: 'ask-for-new-photos',
        title: 'Ask for new photos',
        resolve: {
          page: pageLayout('quality/photo-standards/ask-for-new-photos'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/photo-standards/feature-ask-for-new-photos'
            )
          ).AskForNewPhotosPage,
      },
    ],
  },
];
