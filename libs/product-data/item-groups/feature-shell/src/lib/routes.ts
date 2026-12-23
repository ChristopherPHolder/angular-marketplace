import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Items that belong together.
 * Only for people with `product-data.item-groups.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/item-groups'),
      permissionGuard('product-data.item-groups.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Item groups',
        resolve: { page: pageLayout('product-data/item-groups/item-groups') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/item-groups/feature-item-groups'
            )
          ).ItemGroupsPage,
      },
      {
        path: 'item-group/:id',
        title: 'Item group',
        resolve: { page: pageLayout('product-data/item-groups/item-group') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/item-groups/feature-item-group'
            )
          ).ItemGroupPage,
      },
      {
        path: 'build-an-item-group',
        title: 'Build an item group',
        resolve: {
          page: pageLayout('product-data/item-groups/build-an-item-group'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/item-groups/feature-build-an-item-group'
            )
          ).BuildAnItemGroupPage,
      },
    ],
  },
];
