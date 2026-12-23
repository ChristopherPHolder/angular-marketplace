import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What buyers think of a seller.
 * Only for people with `selling.reputation.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/reputation'),
      permissionGuard('selling.reputation.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Reputation',
        resolve: { page: pageLayout('selling/reputation/reputation') },
        loadComponent: async () =>
          (await import('@marketplace/selling/reputation/feature-reputation'))
            .ReputationPage,
      },
      {
        path: 'reviews-received',
        title: 'Reviews received',
        resolve: { page: pageLayout('selling/reputation/reviews-received') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/reputation/feature-reviews-received'
            )
          ).ReviewsReceivedPage,
      },
    ],
  },
];
