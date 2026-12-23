import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Pictures coming in for products.
 * Only for people with `catalog-ops.media-intake.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/media-intake'),
      permissionGuard('catalog-ops.media-intake.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Image batches',
        resolve: { page: pageLayout('catalog-ops/media-intake/image-batches') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/media-intake/feature-image-batches'
            )
          ).ImageBatchesPage,
      },
      {
        path: 'image-review/:id',
        title: 'Image review',
        resolve: { page: pageLayout('catalog-ops/media-intake/image-review') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/media-intake/feature-image-review'
            )
          ).ImageReviewPage,
      },
      {
        path: 'upload-product-images',
        title: 'Upload product images',
        resolve: {
          page: pageLayout('catalog-ops/media-intake/upload-product-images'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/media-intake/feature-upload-product-images'
            )
          ).UploadProductImagesPage,
      },
      {
        path: 'image-coverage',
        title: 'Image coverage',
        resolve: {
          page: pageLayout('catalog-ops/media-intake/image-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/media-intake/feature-image-coverage'
            )
          ).ImageCoveragePage,
      },
      {
        path: 'crop-and-tag-images',
        title: 'Crop and tag images',
        resolve: {
          page: pageLayout('catalog-ops/media-intake/crop-and-tag-images'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/media-intake/feature-crop-and-tag-images'
            )
          ).CropAndTagImagesPage,
      },
    ],
  },
];
