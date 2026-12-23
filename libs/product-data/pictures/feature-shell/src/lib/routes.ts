import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Pictures of items.
 * Only for people with `product-data.pictures.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/pictures'),
      permissionGuard('product-data.pictures.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Item pictures',
        resolve: { page: pageLayout('product-data/pictures/item-pictures') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/pictures/feature-item-pictures'
            )
          ).ItemPicturesPage,
      },
      {
        path: 'assign-pictures',
        title: 'Assign pictures',
        resolve: { page: pageLayout('product-data/pictures/assign-pictures') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/pictures/feature-assign-pictures'
            )
          ).AssignPicturesPage,
      },
    ],
  },
];
