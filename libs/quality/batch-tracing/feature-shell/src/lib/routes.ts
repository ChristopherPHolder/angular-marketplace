import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where each batch came from and went.
 * Only for people with `quality.batch-tracing.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/batch-tracing'),
      permissionGuard('quality.batch-tracing.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Batches',
        resolve: { page: pageLayout('quality/batch-tracing/batches') },
        loadComponent: async () =>
          (await import('@marketplace/quality/batch-tracing/feature-batches'))
            .BatchesPage,
      },
      {
        path: 'batch-record/:id',
        title: 'Batch record',
        resolve: { page: pageLayout('quality/batch-tracing/batch-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/batch-tracing/feature-batch-record'
            )
          ).BatchRecordPage,
      },
      {
        path: 'register-a-batch',
        title: 'Register a batch',
        resolve: { page: pageLayout('quality/batch-tracing/register-a-batch') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/batch-tracing/feature-register-a-batch'
            )
          ).RegisterABatchPage,
      },
      {
        path: 'batch-spread',
        title: 'Batch spread',
        resolve: { page: pageLayout('quality/batch-tracing/batch-spread') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/batch-tracing/feature-batch-spread'
            )
          ).BatchSpreadPage,
      },
      {
        path: 'quarantine-a-batch',
        title: 'Quarantine a batch',
        resolve: {
          page: pageLayout('quality/batch-tracing/quarantine-a-batch'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/batch-tracing/feature-quarantine-a-batch'
            )
          ).QuarantineABatchPage,
      },
    ],
  },
];
