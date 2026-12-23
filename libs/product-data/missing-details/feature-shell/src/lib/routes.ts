import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Items that are not finished.
 * Only for people with `product-data.missing-details.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/missing-details'),
      permissionGuard('product-data.missing-details.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Missing details',
        resolve: {
          page: pageLayout('product-data/missing-details/missing-details'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/missing-details/feature-missing-details'
            )
          ).MissingDetailsPage,
      },
      {
        path: 'fill-in-details',
        title: 'Fill in details',
        resolve: {
          page: pageLayout('product-data/missing-details/fill-in-details'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/missing-details/feature-fill-in-details'
            )
          ).FillInDetailsPage,
      },
    ],
  },
];
