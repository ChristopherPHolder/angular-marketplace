// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/** Every domain with pages, at the same address in every market. */
export const areas: Routes = [
  {
    path: 'listing/details',
    loadChildren: () =>
      import('@marketplace/listing/details/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/history',
    canMatch: [moduleGuard('listing/history')],
    loadChildren: () =>
      import('@marketplace/listing/history/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/questions',
    canMatch: [moduleGuard('listing/questions')],
    loadChildren: () =>
      import('@marketplace/listing/questions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/reviews',
    canMatch: [moduleGuard('listing/reviews')],
    loadChildren: () =>
      import('@marketplace/listing/reviews/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/sellers',
    loadChildren: () =>
      import('@marketplace/listing/sellers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/pricing',
    canMatch: [moduleGuard('listing/pricing')],
    loadChildren: () =>
      import('@marketplace/listing/pricing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/viewings',
    canMatch: [moduleGuard('listing/viewings')],
    loadChildren: () =>
      import('@marketplace/listing/viewings/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/media',
    loadChildren: () =>
      import('@marketplace/listing/media/feature-shell').then((m) => m.routes),
  },
  {
    path: 'listing/condition',
    canMatch: [moduleGuard('listing/condition')],
    loadChildren: () =>
      import('@marketplace/listing/condition/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing/location',
    canMatch: [moduleGuard('listing/location')],
    loadChildren: () =>
      import('@marketplace/listing/location/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
