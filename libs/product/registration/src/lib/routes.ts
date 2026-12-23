// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'records',
    canMatch: [moduleGuard('product/records')],
    loadChildren: () =>
      import('@marketplace/product/records/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'checklists',
    canMatch: [moduleGuard('product/checklists')],
    loadChildren: () =>
      import('@marketplace/product/checklists/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'compatibility',
    canMatch: [moduleGuard('product/compatibility')],
    loadChildren: () =>
      import('@marketplace/product/compatibility/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sizes',
    canMatch: [moduleGuard('product/sizes')],
    loadChildren: () =>
      import('@marketplace/product/sizes/feature-shell').then((m) => m.routes),
  },
  {
    path: 'calculators',
    canMatch: [moduleGuard('product/calculators')],
    loadChildren: () =>
      import('@marketplace/product/calculators/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'advice',
    canMatch: [moduleGuard('product/advice')],
    loadChildren: () =>
      import('@marketplace/product/advice/feature-shell').then((m) => m.routes),
  },
  {
    path: 'configurator',
    canMatch: [moduleGuard('product/configurator')],
    loadChildren: () =>
      import('@marketplace/product/configurator/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'plans',
    canMatch: [moduleGuard('product/plans')],
    loadChildren: () =>
      import('@marketplace/product/plans/feature-shell').then((m) => m.routes),
  },
  {
    path: 'bookings',
    canMatch: [moduleGuard('product/bookings')],
    loadChildren: () =>
      import('@marketplace/product/bookings/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'requests',
    canMatch: [moduleGuard('product/requests')],
    loadChildren: () =>
      import('@marketplace/product/requests/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'drawings',
    canMatch: [moduleGuard('product/drawings')],
    loadChildren: () =>
      import('@marketplace/product/drawings/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seating',
    canMatch: [moduleGuard('product/seating')],
    loadChildren: () =>
      import('@marketplace/product/seating/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'previews',
    canMatch: [moduleGuard('product/previews')],
    loadChildren: () =>
      import('@marketplace/product/previews/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'samples',
    canMatch: [moduleGuard('product/samples')],
    loadChildren: () =>
      import('@marketplace/product/samples/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'places',
    canMatch: [moduleGuard('product/places')],
    loadChildren: () =>
      import('@marketplace/product/places/feature-shell').then((m) => m.routes),
  },
  {
    path: 'proof',
    canMatch: [moduleGuard('product/proof')],
    loadChildren: () =>
      import('@marketplace/product/proof/feature-shell').then((m) => m.routes),
  },
  {
    path: 'people',
    canMatch: [moduleGuard('product/people')],
    loadChildren: () =>
      import('@marketplace/product/people/feature-shell').then((m) => m.routes),
  },
  {
    path: 'guidance',
    canMatch: [moduleGuard('product/guidance')],
    loadChildren: () =>
      import('@marketplace/product/guidance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'progress',
    canMatch: [moduleGuard('product/progress')],
    loadChildren: () =>
      import('@marketplace/product/progress/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sets',
    canMatch: [moduleGuard('product/sets')],
    loadChildren: () =>
      import('@marketplace/product/sets/feature-shell').then((m) => m.routes),
  },
];
