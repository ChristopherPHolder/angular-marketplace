// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'results',
    loadChildren: () =>
      import('@marketplace/search/results/feature-shell').then((m) => m.routes),
  },
  {
    path: 'query',
    loadChildren: () =>
      import('@marketplace/search/query/feature-shell').then((m) => m.routes),
  },
  {
    path: 'filters',
    loadChildren: () =>
      import('@marketplace/search/filters/feature-shell').then((m) => m.routes),
  },
  {
    path: 'map-search',
    canMatch: [moduleGuard('search/map-search')],
    loadChildren: () =>
      import('@marketplace/search/map-search/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'photo-search',
    canMatch: [moduleGuard('search/photo-search')],
    loadChildren: () =>
      import('@marketplace/search/photo-search/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'chat-search',
    canMatch: [moduleGuard('search/chat-search')],
    loadChildren: () =>
      import('@marketplace/search/chat-search/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'guided-search',
    canMatch: [moduleGuard('search/guided-search')],
    loadChildren: () =>
      import('@marketplace/search/guided-search/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'number-search',
    canMatch: [moduleGuard('search/number-search')],
    loadChildren: () =>
      import('@marketplace/search/number-search/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'saved-searches',
    canMatch: [moduleGuard('search/saved-searches')],
    loadChildren: () =>
      import('@marketplace/search/saved-searches/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'wanted',
    canMatch: [moduleGuard('search/wanted')],
    loadChildren: () =>
      import('@marketplace/search/wanted/feature-shell').then((m) => m.routes),
  },
];
