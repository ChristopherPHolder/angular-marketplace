import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Members who collect points, and what they hold.
 * Only for people with `rewards.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/home'),
      permissionGuard('rewards.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Reward members',
        resolve: { page: pageLayout('rewards/home/reward-members') },
        loadComponent: async () =>
          (await import('@marketplace/rewards/home/feature-reward-members'))
            .RewardMembersPage,
      },
      {
        path: 'reward-account/:id',
        title: 'Reward account',
        resolve: { page: pageLayout('rewards/home/reward-account') },
        loadComponent: async () =>
          (await import('@marketplace/rewards/home/feature-reward-account'))
            .RewardAccountPage,
      },
      {
        path: 'credit-points-by-hand',
        title: 'Credit points by hand',
        resolve: { page: pageLayout('rewards/home/credit-points-by-hand') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/home/feature-credit-points-by-hand'
            )
          ).CreditPointsByHandPage,
      },
      {
        path: 'program-overview',
        title: 'Program overview',
        resolve: { page: pageLayout('rewards/home/program-overview') },
        loadComponent: async () =>
          (await import('@marketplace/rewards/home/feature-program-overview'))
            .ProgramOverviewPage,
      },
      {
        path: 'expire-points-in-bulk',
        title: 'Expire points in bulk',
        resolve: { page: pageLayout('rewards/home/expire-points-in-bulk') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/home/feature-expire-points-in-bulk'
            )
          ).ExpirePointsInBulkPage,
      },
    ],
  },
];
