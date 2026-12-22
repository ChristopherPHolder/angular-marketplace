// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'landing',
    loadChildren: () =>
      import('@marketplace/discovery/landing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'categories',
    canMatch: [moduleGuard('discovery/categories')],
    loadChildren: () =>
      import('@marketplace/discovery/categories/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'collections',
    canMatch: [moduleGuard('discovery/collections')],
    loadChildren: () =>
      import('@marketplace/discovery/collections/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'recommendations',
    canMatch: [moduleGuard('discovery/recommendations')],
    loadChildren: () =>
      import('@marketplace/discovery/recommendations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'guides',
    canMatch: [moduleGuard('discovery/guides')],
    loadChildren: () =>
      import('@marketplace/discovery/guides/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'saved',
    canMatch: [moduleGuard('discovery/saved')],
    loadChildren: () =>
      import('@marketplace/discovery/saved/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'compare',
    canMatch: [moduleGuard('discovery/compare')],
    loadChildren: () =>
      import('@marketplace/discovery/compare/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'deals',
    canMatch: [moduleGuard('discovery/deals')],
    loadChildren: () =>
      import('@marketplace/discovery/deals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'trends',
    canMatch: [moduleGuard('discovery/trends')],
    loadChildren: () =>
      import('@marketplace/discovery/trends/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'events',
    canMatch: [moduleGuard('discovery/events')],
    loadChildren: () =>
      import('@marketplace/discovery/events/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
