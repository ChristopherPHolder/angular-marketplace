import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Proof that professional sellers are who they say.
 * Only for people with `trust-safety.trader-checks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/trader-checks'),
      permissionGuard('trust-safety.trader-checks.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Trader records',
        resolve: {
          page: pageLayout('trust-safety/trader-checks/trader-records'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/trader-checks/feature-trader-records'
            )
          ).TraderRecordsPage,
      },
      {
        path: 'trader-record/:id',
        title: 'Trader record',
        resolve: {
          page: pageLayout('trust-safety/trader-checks/trader-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/trader-checks/feature-trader-record'
            )
          ).TraderRecordPage,
      },
      {
        path: 'request-trader-details',
        title: 'Request trader details',
        resolve: {
          page: pageLayout('trust-safety/trader-checks/request-trader-details'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/trader-checks/feature-request-trader-details'
            )
          ).RequestTraderDetailsPage,
      },
      {
        path: 'traceability-gaps',
        title: 'Traceability gaps',
        resolve: {
          page: pageLayout('trust-safety/trader-checks/traceability-gaps'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/trader-checks/feature-traceability-gaps'
            )
          ).TraceabilityGapsPage,
      },
      {
        path: 'suspend-a-trader',
        title: 'Suspend a trader',
        resolve: {
          page: pageLayout('trust-safety/trader-checks/suspend-a-trader'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/trader-checks/feature-suspend-a-trader'
            )
          ).SuspendATraderPage,
      },
    ],
  },
];
