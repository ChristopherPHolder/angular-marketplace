import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the fraud screening of a page show.
 * Only for people with `insurance.fraud-screening.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/fraud-screening'),
      permissionGuard('insurance.fraud-screening.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Suspicious claims',
        resolve: {
          page: pageLayout('insurance/fraud-screening/suspicious-claims'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/fraud-screening/feature-suspicious-claims'
            )
          ).SuspiciousClaimsPage,
      },
      {
        path: 'suspicion-file/:id',
        title: 'Suspicion file',
        resolve: {
          page: pageLayout('insurance/fraud-screening/suspicion-file'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/fraud-screening/feature-suspicion-file'
            )
          ).SuspicionFilePage,
      },
      {
        path: 'investigate-a-claim',
        title: 'Investigate a claim',
        resolve: {
          page: pageLayout('insurance/fraud-screening/investigate-a-claim'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/fraud-screening/feature-investigate-a-claim'
            )
          ).InvestigateAClaimPage,
      },
      {
        path: 'fraud-signals',
        title: 'Fraud signals',
        resolve: {
          page: pageLayout('insurance/fraud-screening/fraud-signals'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/fraud-screening/feature-fraud-signals'
            )
          ).FraudSignalsPage,
      },
      {
        path: 'tune-a-signal',
        title: 'Tune a signal',
        resolve: {
          page: pageLayout('insurance/fraud-screening/tune-a-signal'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/fraud-screening/feature-tune-a-signal'
            )
          ).TuneASignalPage,
      },
    ],
  },
];
