import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Levels members climb, and what each one gives.
 * Only for people with `rewards.tiers-program.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/tiers-program'),
      permissionGuard('rewards.tiers-program.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Loyalty levels',
        resolve: { page: pageLayout('rewards/tiers-program/loyalty-levels') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/tiers-program/feature-loyalty-levels'
            )
          ).LoyaltyLevelsPage,
      },
      {
        path: 'loyalty-level/:id',
        title: 'Loyalty level',
        resolve: { page: pageLayout('rewards/tiers-program/loyalty-level') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/tiers-program/feature-loyalty-level'
            )
          ).LoyaltyLevelPage,
      },
      {
        path: 'design-a-loyalty-level',
        title: 'Design a loyalty level',
        resolve: {
          page: pageLayout('rewards/tiers-program/design-a-loyalty-level'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/tiers-program/feature-design-a-loyalty-level'
            )
          ).DesignALoyaltyLevelPage,
      },
      {
        path: 'level-movement',
        title: 'Level movement',
        resolve: { page: pageLayout('rewards/tiers-program/level-movement') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/tiers-program/feature-level-movement'
            )
          ).LevelMovementPage,
      },
      {
        path: 'grant-a-level',
        title: 'Grant a level',
        resolve: { page: pageLayout('rewards/tiers-program/grant-a-level') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/tiers-program/feature-grant-a-level'
            )
          ).GrantALevelPage,
      },
    ],
  },
];
