import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the catalog of rewards of a page show.
 * Only for people with `rewards.catalog-of-rewards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/catalog-of-rewards'),
      permissionGuard('rewards.catalog-of-rewards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rewards',
        resolve: { page: pageLayout('rewards/catalog-of-rewards/rewards') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/catalog-of-rewards/feature-rewards'
            )
          ).RewardsPage,
      },
      {
        path: 'reward-detail/:id',
        title: 'Reward detail',
        resolve: {
          page: pageLayout('rewards/catalog-of-rewards/reward-detail'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/catalog-of-rewards/feature-reward-detail'
            )
          ).RewardDetailPage,
      },
      {
        path: 'add-a-reward',
        title: 'Add a reward',
        resolve: {
          page: pageLayout('rewards/catalog-of-rewards/add-a-reward'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/catalog-of-rewards/feature-add-a-reward'
            )
          ).AddARewardPage,
      },
      {
        path: 'reward-popularity',
        title: 'Reward popularity',
        resolve: {
          page: pageLayout('rewards/catalog-of-rewards/reward-popularity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/catalog-of-rewards/feature-reward-popularity'
            )
          ).RewardPopularityPage,
      },
      {
        path: 'restock-a-reward',
        title: 'Restock a reward',
        resolve: {
          page: pageLayout('rewards/catalog-of-rewards/restock-a-reward'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/catalog-of-rewards/feature-restock-a-reward'
            )
          ).RestockARewardPage,
      },
    ],
  },
];
