import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * How a search gets narrower.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'All filters',
    resolve: { page: pageLayout('search/filters/all-filters') },
    loadComponent: async () =>
      (await import('@marketplace/search/filters/feature-all-filters'))
        .AllFiltersPage,
  },
];
