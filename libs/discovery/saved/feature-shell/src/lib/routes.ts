import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What somebody wants to find again.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/saved'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Favourites',
        resolve: { page: pageLayout('discovery/saved/favourites') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/saved/feature-favourites'))
            .FavouritesPage,
      },
      {
        path: 'saved-sellers',
        title: 'Saved sellers',
        resolve: { page: pageLayout('discovery/saved/saved-sellers') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/saved/feature-saved-sellers'))
            .SavedSellersPage,
      },
    ],
  },
];
