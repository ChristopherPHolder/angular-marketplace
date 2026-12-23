import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Telling suppliers what is coming, and hearing what they can do.
 * Only for people with `planning.supplier-collaboration.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/supplier-collaboration'),
      permissionGuard('planning.supplier-collaboration.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Shared forecasts',
        resolve: {
          page: pageLayout('planning/supplier-collaboration/shared-forecasts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/supplier-collaboration/feature-shared-forecasts'
            )
          ).SharedForecastsPage,
      },
      {
        path: 'shared-forecast/:id',
        title: 'Shared forecast',
        resolve: {
          page: pageLayout('planning/supplier-collaboration/shared-forecast'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/supplier-collaboration/feature-shared-forecast'
            )
          ).SharedForecastPage,
      },
      {
        path: 'share-a-forecast',
        title: 'Share a forecast',
        resolve: {
          page: pageLayout('planning/supplier-collaboration/share-a-forecast'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/supplier-collaboration/feature-share-a-forecast'
            )
          ).ShareAForecastPage,
      },
      {
        path: 'commitment-coverage',
        title: 'Commitment coverage',
        resolve: {
          page: pageLayout(
            'planning/supplier-collaboration/commitment-coverage',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/supplier-collaboration/feature-commitment-coverage'
            )
          ).CommitmentCoveragePage,
      },
      {
        path: 'record-a-supplier-commitment',
        title: 'Record a supplier commitment',
        resolve: {
          page: pageLayout(
            'planning/supplier-collaboration/record-a-supplier-commitment',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/supplier-collaboration/feature-record-a-supplier-commitment'
            )
          ).RecordASupplierCommitmentPage,
      },
    ],
  },
];
