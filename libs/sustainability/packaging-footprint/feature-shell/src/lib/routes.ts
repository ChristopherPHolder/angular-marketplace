import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What we wrap goods in, and how much.
 * Only for people with `sustainability.packaging-footprint.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/packaging-footprint'),
      permissionGuard('sustainability.packaging-footprint.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Packaging materials',
        resolve: {
          page: pageLayout(
            'sustainability/packaging-footprint/packaging-materials',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/packaging-footprint/feature-packaging-materials'
            )
          ).PackagingMaterialsPage,
      },
      {
        path: 'packaging-material/:id',
        title: 'Packaging material',
        resolve: {
          page: pageLayout(
            'sustainability/packaging-footprint/packaging-material',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/packaging-footprint/feature-packaging-material'
            )
          ).PackagingMaterialPage,
      },
      {
        path: 'record-packaging-weights',
        title: 'Record packaging weights',
        resolve: {
          page: pageLayout(
            'sustainability/packaging-footprint/record-packaging-weights',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/packaging-footprint/feature-record-packaging-weights'
            )
          ).RecordPackagingWeightsPage,
      },
      {
        path: 'recycled-content',
        title: 'Recycled content',
        resolve: {
          page: pageLayout(
            'sustainability/packaging-footprint/recycled-content',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/packaging-footprint/feature-recycled-content'
            )
          ).RecycledContentPage,
      },
      {
        path: 'file-a-packaging-return',
        title: 'File a packaging return',
        resolve: {
          page: pageLayout(
            'sustainability/packaging-footprint/file-a-packaging-return',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/packaging-footprint/feature-file-a-packaging-return'
            )
          ).FileAPackagingReturnPage,
      },
    ],
  },
];
