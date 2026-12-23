import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Deciding who gets the business.
 * Only for people with `sourcing.awards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/awards'),
      permissionGuard('sourcing.awards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Award decisions',
        resolve: { page: pageLayout('sourcing/awards/award-decisions') },
        loadComponent: async () =>
          (await import('@marketplace/sourcing/awards/feature-award-decisions'))
            .AwardDecisionsPage,
      },
      {
        path: 'award-decision/:id',
        title: 'Award decision',
        resolve: { page: pageLayout('sourcing/awards/award-decision') },
        loadComponent: async () =>
          (await import('@marketplace/sourcing/awards/feature-award-decision'))
            .AwardDecisionPage,
      },
      {
        path: 'propose-an-award',
        title: 'Propose an award',
        resolve: { page: pageLayout('sourcing/awards/propose-an-award') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/awards/feature-propose-an-award'
            )
          ).ProposeAnAwardPage,
      },
      {
        path: 'award-savings',
        title: 'Award savings',
        resolve: { page: pageLayout('sourcing/awards/award-savings') },
        loadComponent: async () =>
          (await import('@marketplace/sourcing/awards/feature-award-savings'))
            .AwardSavingsPage,
      },
      {
        path: 'split-an-award',
        title: 'Split an award',
        resolve: { page: pageLayout('sourcing/awards/split-an-award') },
        loadComponent: async () =>
          (await import('@marketplace/sourcing/awards/feature-split-an-award'))
            .SplitAnAwardPage,
      },
    ],
  },
];
