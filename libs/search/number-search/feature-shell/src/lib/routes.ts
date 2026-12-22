import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Finding one thing by its number.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('search/number-search')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Look up by number',
        resolve: { page: pageLayout('search/number-search/look-up-by-number') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/search/number-search/feature-look-up-by-number'
            )
          ).LookUpByNumberPage,
      },
    ],
  },
];
