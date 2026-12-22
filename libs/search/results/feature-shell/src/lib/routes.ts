import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * What was found.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Results',
    resolve: { page: pageLayout('search/results/results') },
    loadComponent: async () =>
      (await import('@marketplace/search/results/feature-results')).ResultsPage,
  },
];
