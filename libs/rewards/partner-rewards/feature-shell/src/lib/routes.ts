import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the partner rewards of a page show.
 * Only for people with `rewards.partner-rewards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/partner-rewards'),
      permissionGuard('rewards.partner-rewards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Reward partners',
        resolve: {
          page: pageLayout('rewards/partner-rewards/reward-partners'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/partner-rewards/feature-reward-partners'
            )
          ).RewardPartnersPage,
      },
      {
        path: 'reward-partner/:id',
        title: 'Reward partner',
        resolve: { page: pageLayout('rewards/partner-rewards/reward-partner') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/partner-rewards/feature-reward-partner'
            )
          ).RewardPartnerPage,
      },
      {
        path: 'add-a-reward-partner',
        title: 'Add a reward partner',
        resolve: {
          page: pageLayout('rewards/partner-rewards/add-a-reward-partner'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/partner-rewards/feature-add-a-reward-partner'
            )
          ).AddARewardPartnerPage,
      },
      {
        path: 'partner-exchange',
        title: 'Partner exchange',
        resolve: {
          page: pageLayout('rewards/partner-rewards/partner-exchange'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/partner-rewards/feature-partner-exchange'
            )
          ).PartnerExchangePage,
      },
      {
        path: 'settle-with-a-partner',
        title: 'Settle with a partner',
        resolve: {
          page: pageLayout('rewards/partner-rewards/settle-with-a-partner'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/partner-rewards/feature-settle-with-a-partner'
            )
          ).SettleWithAPartnerPage,
      },
    ],
  },
];
