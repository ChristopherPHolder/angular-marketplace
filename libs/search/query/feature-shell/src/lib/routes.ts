import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * What somebody asks for.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Advanced search',
    resolve: { page: pageLayout('search/query/advanced-search') },
    loadComponent: async () =>
      (await import('@marketplace/search/query/feature-advanced-search'))
        .AdvancedSearchPage,
  },
];
