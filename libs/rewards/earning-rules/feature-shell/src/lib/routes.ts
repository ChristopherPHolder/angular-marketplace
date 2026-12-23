import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the earning rules of a page show.
 * Only for people with `rewards.earning-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/earning-rules'),
      permissionGuard('rewards.earning-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Earning rules',
        resolve: { page: pageLayout('rewards/earning-rules/earning-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/earning-rules/feature-earning-rules'
            )
          ).EarningRulesPage,
      },
      {
        path: 'earning-rule/:id',
        title: 'Earning rule',
        resolve: { page: pageLayout('rewards/earning-rules/earning-rule') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/earning-rules/feature-earning-rule'
            )
          ).EarningRulePage,
      },
      {
        path: 'create-an-earning-rule',
        title: 'Create an earning rule',
        resolve: {
          page: pageLayout('rewards/earning-rules/create-an-earning-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/earning-rules/feature-create-an-earning-rule'
            )
          ).CreateAnEarningRulePage,
      },
      {
        path: 'points-issued',
        title: 'Points issued',
        resolve: { page: pageLayout('rewards/earning-rules/points-issued') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/earning-rules/feature-points-issued'
            )
          ).PointsIssuedPage,
      },
      {
        path: 'run-a-double-points-day',
        title: 'Run a double points day',
        resolve: {
          page: pageLayout('rewards/earning-rules/run-a-double-points-day'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/earning-rules/feature-run-a-double-points-day'
            )
          ).RunADoublePointsDayPage,
      },
    ],
  },
];
