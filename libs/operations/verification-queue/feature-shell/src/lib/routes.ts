import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Checking who people are.
 * Only for people with `operations.verification-queue.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.verification-queue.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Identity queue',
        resolve: {
          page: pageLayout('operations/verification-queue/identity-queue'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/verification-queue/feature-identity-queue'
            )
          ).IdentityQueuePage,
      },
      {
        path: 'identity-review/:id',
        title: 'Identity review',
        resolve: {
          page: pageLayout('operations/verification-queue/identity-review'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/verification-queue/feature-identity-review'
            )
          ).IdentityReviewPage,
      },
    ],
  },
];
