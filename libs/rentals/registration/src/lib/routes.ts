// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('rentals/home')],
    loadChildren: () =>
      import('@marketplace/rentals/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'fleet-of-assets',
    canMatch: [moduleGuard('rentals/fleet-of-assets')],
    loadChildren: () =>
      import('@marketplace/rentals/fleet-of-assets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'rate-plans',
    canMatch: [moduleGuard('rentals/rate-plans')],
    loadChildren: () =>
      import('@marketplace/rentals/rate-plans/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'availability-calendar',
    canMatch: [moduleGuard('rentals/availability-calendar')],
    loadChildren: () =>
      import('@marketplace/rentals/availability-calendar/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'handovers',
    canMatch: [moduleGuard('rentals/handovers')],
    loadChildren: () =>
      import('@marketplace/rentals/handovers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'damage',
    canMatch: [moduleGuard('rentals/damage')],
    loadChildren: () =>
      import('@marketplace/rentals/damage/feature-shell').then((m) => m.routes),
  },
  {
    path: 'deposits',
    canMatch: [moduleGuard('rentals/deposits')],
    loadChildren: () =>
      import('@marketplace/rentals/deposits/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'late-returns',
    canMatch: [moduleGuard('rentals/late-returns')],
    loadChildren: () =>
      import('@marketplace/rentals/late-returns/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'renter-checks',
    canMatch: [moduleGuard('rentals/renter-checks')],
    loadChildren: () =>
      import('@marketplace/rentals/renter-checks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'delivery-runs',
    canMatch: [moduleGuard('rentals/delivery-runs')],
    loadChildren: () =>
      import('@marketplace/rentals/delivery-runs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'long-term',
    canMatch: [moduleGuard('rentals/long-term')],
    loadChildren: () =>
      import('@marketplace/rentals/long-term/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'asset-returns',
    canMatch: [moduleGuard('rentals/asset-returns')],
    loadChildren: () =>
      import('@marketplace/rentals/asset-returns/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
