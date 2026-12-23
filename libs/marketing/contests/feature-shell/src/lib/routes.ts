import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Draws and competitions.
 * Only for people with `marketing.contests.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/contests'),
      permissionGuard('marketing.contests.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Contests',
        resolve: { page: pageLayout('marketing/contests/contests') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/contests/feature-contests'))
            .ContestsPage,
      },
      {
        path: 'contest/:id',
        title: 'Contest',
        resolve: { page: pageLayout('marketing/contests/contest') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/contests/feature-contest'))
            .ContestPage,
      },
      {
        path: 'set-up-a-contest',
        title: 'Set up a contest',
        resolve: { page: pageLayout('marketing/contests/set-up-a-contest') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/contests/feature-set-up-a-contest'
            )
          ).SetUpAContestPage,
      },
      {
        path: 'take-part',
        title: 'Take part',
        resolve: { page: pageLayout('marketing/contests/take-part') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/contests/feature-take-part'))
            .TakePartPage,
      },
    ],
  },
];
