import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What people typed before they came.
 * Only for people with `insights.search-terms.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/search-terms'),
      permissionGuard('insights.search-terms.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Search terms',
        resolve: { page: pageLayout('insights/search-terms/search-terms') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/search-terms/feature-search-terms'
            )
          ).SearchTermsPage,
      },
      {
        path: 'search-term/:id',
        title: 'Search term',
        resolve: { page: pageLayout('insights/search-terms/search-term') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/search-terms/feature-search-term'
            )
          ).SearchTermPage,
      },
    ],
  },
];
