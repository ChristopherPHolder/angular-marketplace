// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('shipping-desk/home')],
    data: { domainPermission: 'shipping-desk.home.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'carriers',
    canMatch: [moduleGuard('shipping-desk/carriers')],
    data: { domainPermission: 'shipping-desk.carriers.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/carriers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'rate-cards',
    canMatch: [moduleGuard('shipping-desk/rate-cards')],
    data: { domainPermission: 'shipping-desk.rate-cards.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/rate-cards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'checkout-options',
    canMatch: [moduleGuard('shipping-desk/checkout-options')],
    data: { domainPermission: 'shipping-desk.checkout-options.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/checkout-options/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'zones',
    canMatch: [moduleGuard('shipping-desk/zones')],
    data: { domainPermission: 'shipping-desk.zones.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/zones/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'packaging',
    canMatch: [moduleGuard('shipping-desk/packaging')],
    data: { domainPermission: 'shipping-desk.packaging.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/packaging/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'tracking',
    canMatch: [moduleGuard('shipping-desk/tracking')],
    data: { domainPermission: 'shipping-desk.tracking.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/tracking/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'carrier-claims',
    canMatch: [moduleGuard('shipping-desk/carrier-claims')],
    data: { domainPermission: 'shipping-desk.carrier-claims.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/carrier-claims/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'freight',
    canMatch: [moduleGuard('shipping-desk/freight')],
    data: { domainPermission: 'shipping-desk.freight.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/freight/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'freight-audit',
    canMatch: [moduleGuard('shipping-desk/freight-audit')],
    data: { domainPermission: 'shipping-desk.freight-audit.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/freight-audit/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pickups',
    canMatch: [moduleGuard('shipping-desk/pickups')],
    data: { domainPermission: 'shipping-desk.pickups.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/pickups/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'customs-papers',
    canMatch: [moduleGuard('shipping-desk/customs-papers')],
    data: { domainPermission: 'shipping-desk.customs-papers.view' },
    loadChildren: () =>
      import('@marketplace/shipping-desk/customs-papers/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
