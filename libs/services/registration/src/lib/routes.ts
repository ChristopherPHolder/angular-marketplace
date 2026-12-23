// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'overview',
    canMatch: [moduleGuard('services/overview')],
    loadChildren: () =>
      import('@marketplace/services/overview/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'finance',
    canMatch: [moduleGuard('services/finance')],
    loadChildren: () =>
      import('@marketplace/services/finance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'insurance',
    canMatch: [moduleGuard('services/insurance')],
    loadChildren: () =>
      import('@marketplace/services/insurance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'inspections',
    canMatch: [moduleGuard('services/inspections')],
    loadChildren: () =>
      import('@marketplace/services/inspections/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'transport',
    canMatch: [moduleGuard('services/transport')],
    loadChildren: () =>
      import('@marketplace/services/transport/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'valuation',
    canMatch: [moduleGuard('services/valuation')],
    loadChildren: () =>
      import('@marketplace/services/valuation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'paperwork',
    canMatch: [moduleGuard('services/paperwork')],
    loadChildren: () =>
      import('@marketplace/services/paperwork/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'rentals',
    canMatch: [moduleGuard('services/rentals')],
    loadChildren: () =>
      import('@marketplace/services/rentals/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
