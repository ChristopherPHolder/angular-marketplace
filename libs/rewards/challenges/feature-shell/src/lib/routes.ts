import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the challenges of a page show.
 * Only for people with `rewards.challenges.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/challenges'),
      permissionGuard('rewards.challenges.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Challenges',
        resolve: { page: pageLayout('rewards/challenges/challenges') },
        loadComponent: async () =>
          (await import('@marketplace/rewards/challenges/feature-challenges'))
            .ChallengesPage,
      },
      {
        path: 'challenge/:id',
        title: 'Challenge',
        resolve: { page: pageLayout('rewards/challenges/challenge') },
        loadComponent: async () =>
          (await import('@marketplace/rewards/challenges/feature-challenge'))
            .ChallengePage,
      },
      {
        path: 'launch-a-challenge',
        title: 'Launch a challenge',
        resolve: { page: pageLayout('rewards/challenges/launch-a-challenge') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/challenges/feature-launch-a-challenge'
            )
          ).LaunchAChallengePage,
      },
      {
        path: 'participation',
        title: 'Participation',
        resolve: { page: pageLayout('rewards/challenges/participation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/challenges/feature-participation'
            )
          ).ParticipationPage,
      },
      {
        path: 'award-a-badge',
        title: 'Award a badge',
        resolve: { page: pageLayout('rewards/challenges/award-a-badge') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/challenges/feature-award-a-badge'
            )
          ).AwardABadgePage,
      },
    ],
  },
];
