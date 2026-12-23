import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Choosing where to sit.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/seating')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Choose your places',
        resolve: { page: pageLayout('product/seating/choose-your-places') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/seating/feature-choose-your-places'
            )
          ).ChooseYourPlacesPage,
      },
    ],
  },
];
