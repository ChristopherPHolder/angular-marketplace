import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Listings somebody put together with care.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/collections')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Collection index',
        resolve: { page: pageLayout('discovery/collections/collection-index') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/discovery/collections/feature-collection-index'
            )
          ).CollectionIndexPage,
      },
      {
        path: 'collection/:id',
        title: 'Collection',
        resolve: { page: pageLayout('discovery/collections/collection') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/discovery/collections/feature-collection'
            )
          ).CollectionPage,
      },
    ],
  },
];
