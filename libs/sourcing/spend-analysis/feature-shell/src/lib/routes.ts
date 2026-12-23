import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Understanding where company money goes.
 * Only for people with `sourcing.spend-analysis.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/spend-analysis'),
      permissionGuard('sourcing.spend-analysis.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Spend records',
        resolve: { page: pageLayout('sourcing/spend-analysis/spend-records') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/spend-analysis/feature-spend-records'
            )
          ).SpendRecordsPage,
      },
      {
        path: 'spend-breakdown/:id',
        title: 'Spend breakdown',
        resolve: {
          page: pageLayout('sourcing/spend-analysis/spend-breakdown'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/spend-analysis/feature-spend-breakdown'
            )
          ).SpendBreakdownPage,
      },
      {
        path: 'upload-spend-data',
        title: 'Upload spend data',
        resolve: {
          page: pageLayout('sourcing/spend-analysis/upload-spend-data'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/spend-analysis/feature-upload-spend-data'
            )
          ).UploadSpendDataPage,
      },
      {
        path: 'spend-cube',
        title: 'Spend cube',
        resolve: { page: pageLayout('sourcing/spend-analysis/spend-cube') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/spend-analysis/feature-spend-cube'
            )
          ).SpendCubePage,
      },
      {
        path: 'classify-spend',
        title: 'Classify spend',
        resolve: { page: pageLayout('sourcing/spend-analysis/classify-spend') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/spend-analysis/feature-classify-spend'
            )
          ).ClassifySpendPage,
      },
    ],
  },
];
