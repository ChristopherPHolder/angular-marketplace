import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the claims handling of a page show.
 * Only for people with `insurance.claims-handling.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/claims-handling'),
      permissionGuard('insurance.claims-handling.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cover claims',
        resolve: { page: pageLayout('insurance/claims-handling/cover-claims') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/claims-handling/feature-cover-claims'
            )
          ).CoverClaimsPage,
      },
      {
        path: 'cover-claim-file/:id',
        title: 'Cover claim file',
        resolve: {
          page: pageLayout('insurance/claims-handling/cover-claim-file'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/claims-handling/feature-cover-claim-file'
            )
          ).CoverClaimFilePage,
      },
      {
        path: 'report-a-loss',
        title: 'Report a loss',
        resolve: {
          page: pageLayout('insurance/claims-handling/report-a-loss'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/claims-handling/feature-report-a-loss'
            )
          ).ReportALossPage,
      },
      {
        path: 'claim-pipeline',
        title: 'Claim pipeline',
        resolve: {
          page: pageLayout('insurance/claims-handling/claim-pipeline'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/claims-handling/feature-claim-pipeline'
            )
          ).ClaimPipelinePage,
      },
      {
        path: 'record-a-settlement',
        title: 'Record a settlement',
        resolve: {
          page: pageLayout('insurance/claims-handling/record-a-settlement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/claims-handling/feature-record-a-settlement'
            )
          ).RecordASettlementPage,
      },
    ],
  },
];
