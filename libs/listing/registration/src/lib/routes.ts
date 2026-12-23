// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'details',
    loadChildren: () =>
      import('@marketplace/listing/details/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'history',
    canMatch: [moduleGuard('listing/history')],
    loadChildren: () =>
      import('@marketplace/listing/history/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'questions',
    canMatch: [moduleGuard('listing/questions')],
    loadChildren: () =>
      import('@marketplace/listing/questions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reviews',
    canMatch: [moduleGuard('listing/reviews')],
    loadChildren: () =>
      import('@marketplace/listing/reviews/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sellers',
    loadChildren: () =>
      import('@marketplace/listing/sellers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pricing',
    canMatch: [moduleGuard('listing/pricing')],
    loadChildren: () =>
      import('@marketplace/listing/pricing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'viewings',
    canMatch: [moduleGuard('listing/viewings')],
    loadChildren: () =>
      import('@marketplace/listing/viewings/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'media',
    loadChildren: () =>
      import('@marketplace/listing/media/feature-shell').then((m) => m.routes),
  },
  {
    path: 'condition',
    canMatch: [moduleGuard('listing/condition')],
    loadChildren: () =>
      import('@marketplace/listing/condition/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'location',
    canMatch: [moduleGuard('listing/location')],
    loadChildren: () =>
      import('@marketplace/listing/location/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
