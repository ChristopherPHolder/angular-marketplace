import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Points for coming back.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('account/loyalty'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Membership',
        resolve: { page: pageLayout('account/loyalty/membership') },
        loadComponent: async () =>
          (await import('@marketplace/account/loyalty/feature-membership'))
            .MembershipPage,
      },
      {
        path: 'rewards',
        title: 'Rewards',
        resolve: { page: pageLayout('account/loyalty/rewards') },
        loadComponent: async () =>
          (await import('@marketplace/account/loyalty/feature-rewards'))
            .RewardsPage,
      },
    ],
  },
];
