import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Knowing the costs before selling.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/fee-estimator'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Fee schedules',
        resolve: {
          page: pageLayout('seller-success/fee-estimator/fee-schedules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/fee-estimator/feature-fee-schedules'
            )
          ).FeeSchedulesPage,
      },
      {
        path: 'fee-schedule/:id',
        title: 'Fee schedule',
        resolve: {
          page: pageLayout('seller-success/fee-estimator/fee-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/fee-estimator/feature-fee-schedule'
            )
          ).FeeSchedulePage,
      },
      {
        path: 'estimate-my-fees',
        title: 'Estimate my fees',
        resolve: {
          page: pageLayout('seller-success/fee-estimator/estimate-my-fees'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/fee-estimator/feature-estimate-my-fees'
            )
          ).EstimateMyFeesPage,
      },
      {
        path: 'fee-breakdown',
        title: 'Fee breakdown',
        resolve: {
          page: pageLayout('seller-success/fee-estimator/fee-breakdown'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/fee-estimator/feature-fee-breakdown'
            )
          ).FeeBreakdownPage,
      },
      {
        path: 'compare-selling-plans',
        title: 'Compare selling plans',
        resolve: {
          page: pageLayout(
            'seller-success/fee-estimator/compare-selling-plans',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/fee-estimator/feature-compare-selling-plans'
            )
          ).CompareSellingPlansPage,
      },
    ],
  },
];
