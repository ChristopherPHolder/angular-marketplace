import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What goes with what.
 * Only for people with `product-data.related-items.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/related-items'),
      permissionGuard('product-data.related-items.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Related items',
        resolve: {
          page: pageLayout('product-data/related-items/related-items'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/related-items/feature-related-items'
            )
          ).RelatedItemsPage,
      },
      {
        path: 'relate-items',
        title: 'Relate items',
        resolve: {
          page: pageLayout('product-data/related-items/relate-items'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/related-items/feature-relate-items'
            )
          ).RelateItemsPage,
      },
    ],
  },
];
