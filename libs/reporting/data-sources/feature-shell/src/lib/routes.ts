import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where report figures come from.
 * Only for people with `reporting.data-sources.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/data-sources'),
      permissionGuard('reporting.data-sources.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Report datasets',
        resolve: { page: pageLayout('reporting/data-sources/report-datasets') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-sources/feature-report-datasets'
            )
          ).ReportDatasetsPage,
      },
      {
        path: 'report-dataset/:id',
        title: 'Report dataset',
        resolve: { page: pageLayout('reporting/data-sources/report-dataset') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-sources/feature-report-dataset'
            )
          ).ReportDatasetPage,
      },
      {
        path: 'add-a-dataset',
        title: 'Add a dataset',
        resolve: { page: pageLayout('reporting/data-sources/add-a-dataset') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-sources/feature-add-a-dataset'
            )
          ).AddADatasetPage,
      },
      {
        path: 'dataset-freshness',
        title: 'Dataset freshness',
        resolve: {
          page: pageLayout('reporting/data-sources/dataset-freshness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-sources/feature-dataset-freshness'
            )
          ).DatasetFreshnessPage,
      },
      {
        path: 'join-two-datasets',
        title: 'Join two datasets',
        resolve: {
          page: pageLayout('reporting/data-sources/join-two-datasets'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-sources/feature-join-two-datasets'
            )
          ).JoinTwoDatasetsPage,
      },
    ],
  },
];
