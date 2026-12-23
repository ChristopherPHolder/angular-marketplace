import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What sellers earn for results.
 * Only for people with `quoting.incentives.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/incentives'),
      permissionGuard('quoting.incentives.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sales incentives',
        resolve: { page: pageLayout('quoting/incentives/sales-incentives') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/incentives/feature-sales-incentives'
            )
          ).SalesIncentivesPage,
      },
      {
        path: 'incentive-plan/:id',
        title: 'Incentive plan',
        resolve: { page: pageLayout('quoting/incentives/incentive-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/incentives/feature-incentive-plan'
            )
          ).IncentivePlanPage,
      },
      {
        path: 'create-an-incentive-plan',
        title: 'Create an incentive plan',
        resolve: {
          page: pageLayout('quoting/incentives/create-an-incentive-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/incentives/feature-create-an-incentive-plan'
            )
          ).CreateAnIncentivePlanPage,
      },
      {
        path: 'incentive-forecast',
        title: 'Incentive forecast',
        resolve: { page: pageLayout('quoting/incentives/incentive-forecast') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/incentives/feature-incentive-forecast'
            )
          ).IncentiveForecastPage,
      },
      {
        path: 'dispute-an-incentive',
        title: 'Dispute an incentive',
        resolve: {
          page: pageLayout('quoting/incentives/dispute-an-incentive'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/incentives/feature-dispute-an-incentive'
            )
          ).DisputeAnIncentivePage,
      },
    ],
  },
];
