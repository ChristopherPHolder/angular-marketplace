import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Searches that go on by themselves.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('search/saved-searches'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Saved searches',
        resolve: { page: pageLayout('search/saved-searches/saved-searches') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/search/saved-searches/feature-saved-searches'
            )
          ).SavedSearchesPage,
      },
      {
        path: 'search-alert',
        title: 'Search alert',
        resolve: { page: pageLayout('search/saved-searches/search-alert') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/search/saved-searches/feature-search-alert'
            )
          ).SearchAlertPage,
      },
    ],
  },
];
