import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Labels on the shelves.
 * Only for people with `stores.price-tags.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/price-tags'),
      permissionGuard('stores.price-tags.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Price tags',
        resolve: { page: pageLayout('stores/price-tags/price-tags') },
        loadComponent: async () =>
          (await import('@marketplace/stores/price-tags/feature-price-tags'))
            .PriceTagsPage,
      },
      {
        path: 'print-price-tags',
        title: 'Print price tags',
        resolve: { page: pageLayout('stores/price-tags/print-price-tags') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/price-tags/feature-print-price-tags'
            )
          ).PrintPriceTagsPage,
      },
    ],
  },
];
