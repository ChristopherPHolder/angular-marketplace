import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Looking at apps before anybody gets them.
 * Only for people with `developers.app-review.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('developers/app-review'),
      permissionGuard('developers.app-review.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Apps to review',
        resolve: { page: pageLayout('developers/app-review/apps-to-review') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/app-review/feature-apps-to-review'
            )
          ).AppsToReviewPage,
      },
      {
        path: 'app-review/:id',
        title: 'App review',
        resolve: { page: pageLayout('developers/app-review/app-review') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/app-review/feature-app-review'
            )
          ).AppReviewPage,
      },
    ],
  },
];
