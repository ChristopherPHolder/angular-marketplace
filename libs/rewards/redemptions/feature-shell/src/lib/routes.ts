import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the redemptions of a page show.
 * Only for people with `rewards.redemptions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/redemptions'),
      permissionGuard('rewards.redemptions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Redemptions',
        resolve: { page: pageLayout('rewards/redemptions/redemptions') },
        loadComponent: async () =>
          (await import('@marketplace/rewards/redemptions/feature-redemptions'))
            .RedemptionsPage,
      },
      {
        path: 'redemption/:id',
        title: 'Redemption',
        resolve: { page: pageLayout('rewards/redemptions/redemption') },
        loadComponent: async () =>
          (await import('@marketplace/rewards/redemptions/feature-redemption'))
            .RedemptionPage,
      },
      {
        path: 'reverse-a-redemption',
        title: 'Reverse a redemption',
        resolve: {
          page: pageLayout('rewards/redemptions/reverse-a-redemption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/redemptions/feature-reverse-a-redemption'
            )
          ).ReverseARedemptionPage,
      },
      {
        path: 'redemption-patterns',
        title: 'Redemption patterns',
        resolve: {
          page: pageLayout('rewards/redemptions/redemption-patterns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/redemptions/feature-redemption-patterns'
            )
          ).RedemptionPatternsPage,
      },
      {
        path: 'set-redemption-limits',
        title: 'Set redemption limits',
        resolve: {
          page: pageLayout('rewards/redemptions/set-redemption-limits'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/redemptions/feature-set-redemption-limits'
            )
          ).SetRedemptionLimitsPage,
      },
    ],
  },
];
