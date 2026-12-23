import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What is around a place.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/places')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Place explorer',
        resolve: { page: pageLayout('product/places/place-explorer') },
        loadComponent: async () =>
          (await import('@marketplace/product/places/feature-place-explorer'))
            .PlaceExplorerPage,
      },
    ],
  },
];
