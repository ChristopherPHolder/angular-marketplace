import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Searching by place.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('search/map-search')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Search on a map',
        resolve: { page: pageLayout('search/map-search/search-on-a-map') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/search/map-search/feature-search-on-a-map'
            )
          ).SearchOnAMapPage,
      },
    ],
  },
];
