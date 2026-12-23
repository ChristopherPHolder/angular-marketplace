import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Loading many products and keeping them healthy.
 * Only for people with `catalog-ops.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/home'),
      permissionGuard('catalog-ops.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Catalog batches',
        resolve: { page: pageLayout('catalog-ops/home/catalog-batches') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/home/feature-catalog-batches'
            )
          ).CatalogBatchesPage,
      },
      {
        path: 'catalog-batch/:id',
        title: 'Catalog batch',
        resolve: { page: pageLayout('catalog-ops/home/catalog-batch') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/home/feature-catalog-batch'))
            .CatalogBatchPage,
      },
      {
        path: 'upload-products',
        title: 'Upload products',
        resolve: { page: pageLayout('catalog-ops/home/upload-products') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/home/feature-upload-products'
            )
          ).UploadProductsPage,
      },
      {
        path: 'catalog-health',
        title: 'Catalog health',
        resolve: { page: pageLayout('catalog-ops/home/catalog-health') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/home/feature-catalog-health'))
            .CatalogHealthPage,
      },
      {
        path: 'retry-a-batch',
        title: 'Retry a batch',
        resolve: { page: pageLayout('catalog-ops/home/retry-a-batch') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/home/feature-retry-a-batch'))
            .RetryABatchPage,
      },
    ],
  },
];
