import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The same thing twice.
 * Only for people with `product-data.duplicates.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/duplicates'),
      permissionGuard('product-data.duplicates.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Possible duplicates',
        resolve: {
          page: pageLayout('product-data/duplicates/possible-duplicates'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/duplicates/feature-possible-duplicates'
            )
          ).PossibleDuplicatesPage,
      },
      {
        path: 'merge-items',
        title: 'Merge items',
        resolve: { page: pageLayout('product-data/duplicates/merge-items') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/duplicates/feature-merge-items'
            )
          ).MergeItemsPage,
      },
    ],
  },
];
