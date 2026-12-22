import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * What people see first in a market.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Landing',
    resolve: { page: pageLayout('discovery/landing/landing') },
    loadComponent: async () =>
      (await import('@marketplace/discovery/landing/feature-landing'))
        .LandingPage,
  },
];
