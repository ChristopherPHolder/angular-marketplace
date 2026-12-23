import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How the market is found from outside.
 * Only for people with `content.search-engines.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/search-engines'),
      permissionGuard('content.search-engines.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Search engine check',
        resolve: {
          page: pageLayout('content/search-engines/search-engine-check'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/search-engines/feature-search-engine-check'
            )
          ).SearchEngineCheckPage,
      },
      {
        path: 'page-titles',
        title: 'Page titles',
        resolve: { page: pageLayout('content/search-engines/page-titles') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/search-engines/feature-page-titles'
            )
          ).PageTitlesPage,
      },
      {
        path: 'redirects',
        title: 'Redirects',
        resolve: { page: pageLayout('content/search-engines/redirects') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/search-engines/feature-redirects'
            )
          ).RedirectsPage,
      },
    ],
  },
];
