import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money going out to sellers.
 * Only for people with `commissions.payout-runs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/payout-runs'),
      permissionGuard('commissions.payout-runs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payout runs',
        resolve: { page: pageLayout('commissions/payout-runs/payout-runs') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/payout-runs/feature-payout-runs'
            )
          ).PayoutRunsPage,
      },
      {
        path: 'payout-run/:id',
        title: 'Payout run',
        resolve: { page: pageLayout('commissions/payout-runs/payout-run') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/payout-runs/feature-payout-run'
            )
          ).PayoutRunPage,
      },
      {
        path: 'schedule-a-payout-run',
        title: 'Schedule a payout run',
        resolve: {
          page: pageLayout('commissions/payout-runs/schedule-a-payout-run'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/payout-runs/feature-schedule-a-payout-run'
            )
          ).ScheduleAPayoutRunPage,
      },
      {
        path: 'cash-flow',
        title: 'Cash flow',
        resolve: { page: pageLayout('commissions/payout-runs/cash-flow') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/payout-runs/feature-cash-flow'
            )
          ).CashFlowPage,
      },
      {
        path: 'hold-a-payout',
        title: 'Hold a payout',
        resolve: { page: pageLayout('commissions/payout-runs/hold-a-payout') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/payout-runs/feature-hold-a-payout'
            )
          ).HoldAPayoutPage,
      },
    ],
  },
];
