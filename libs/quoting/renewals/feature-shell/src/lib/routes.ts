import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Contracts that come up for renewal.
 * Only for people with `quoting.renewals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/renewals'),
      permissionGuard('quoting.renewals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Upcoming renewals',
        resolve: { page: pageLayout('quoting/renewals/upcoming-renewals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/renewals/feature-upcoming-renewals'
            )
          ).UpcomingRenewalsPage,
      },
      {
        path: 'renewal-file/:id',
        title: 'Renewal file',
        resolve: { page: pageLayout('quoting/renewals/renewal-file') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/renewals/feature-renewal-file'))
            .RenewalFilePage,
      },
      {
        path: 'prepare-a-renewal',
        title: 'Prepare a renewal',
        resolve: { page: pageLayout('quoting/renewals/prepare-a-renewal') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/renewals/feature-prepare-a-renewal'
            )
          ).PrepareARenewalPage,
      },
      {
        path: 'renewal-rate',
        title: 'Renewal rate',
        resolve: { page: pageLayout('quoting/renewals/renewal-rate') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/renewals/feature-renewal-rate'))
            .RenewalRatePage,
      },
      {
        path: 'record-a-churn-reason',
        title: 'Record a churn reason',
        resolve: { page: pageLayout('quoting/renewals/record-a-churn-reason') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/renewals/feature-record-a-churn-reason'
            )
          ).RecordAChurnReasonPage,
      },
    ],
  },
];
