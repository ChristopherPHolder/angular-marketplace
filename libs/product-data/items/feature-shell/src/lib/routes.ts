import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The catalogue.
 * Only for people with `product-data.items.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/items'),
      permissionGuard('product-data.items.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items',
        resolve: { page: pageLayout('product-data/items/items') },
        loadComponent: async () =>
          (await import('@marketplace/product-data/items/feature-items'))
            .ItemsPage,
      },
      {
        path: 'item/:id',
        title: 'Item',
        resolve: { page: pageLayout('product-data/items/item') },
        loadComponent: async () =>
          (await import('@marketplace/product-data/items/feature-item'))
            .ItemPage,
      },
      {
        path: 'edit-an-item/:id',
        title: 'Edit an item',
        resolve: { page: pageLayout('product-data/items/edit-an-item') },
        loadComponent: async () =>
          (await import('@marketplace/product-data/items/feature-edit-an-item'))
            .EditAnItemPage,
      },
    ],
  },
];
