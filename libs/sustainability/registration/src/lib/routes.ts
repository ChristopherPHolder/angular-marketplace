// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('sustainability/home')],
    data: { domainPermission: 'sustainability.home.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'emissions',
    canMatch: [moduleGuard('sustainability/emissions')],
    data: { domainPermission: 'sustainability.emissions.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/emissions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'product-footprint',
    canMatch: [moduleGuard('sustainability/product-footprint')],
    data: { domainPermission: 'sustainability.product-footprint.view' },
    loadChildren: () =>
      import(
        '@marketplace/sustainability/product-footprint/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'green-claims',
    canMatch: [moduleGuard('sustainability/green-claims')],
    data: { domainPermission: 'sustainability.green-claims.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/green-claims/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'packaging-footprint',
    canMatch: [moduleGuard('sustainability/packaging-footprint')],
    data: { domainPermission: 'sustainability.packaging-footprint.view' },
    loadChildren: () =>
      import(
        '@marketplace/sustainability/packaging-footprint/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'circular',
    canMatch: [moduleGuard('sustainability/circular')],
    data: { domainPermission: 'sustainability.circular.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/circular/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-footprint',
    canMatch: [moduleGuard('sustainability/supplier-footprint')],
    data: { domainPermission: 'sustainability.supplier-footprint.view' },
    loadChildren: () =>
      import(
        '@marketplace/sustainability/supplier-footprint/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'offsets',
    canMatch: [moduleGuard('sustainability/offsets')],
    data: { domainPermission: 'sustainability.offsets.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/offsets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'low-impact-delivery',
    canMatch: [moduleGuard('sustainability/low-impact-delivery')],
    data: { domainPermission: 'sustainability.low-impact-delivery.view' },
    loadChildren: () =>
      import(
        '@marketplace/sustainability/low-impact-delivery/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'repairability',
    canMatch: [moduleGuard('sustainability/repairability')],
    data: { domainPermission: 'sustainability.repairability.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/repairability/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'waste',
    canMatch: [moduleGuard('sustainability/waste')],
    data: { domainPermission: 'sustainability.waste.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/waste/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'disclosures',
    canMatch: [moduleGuard('sustainability/disclosures')],
    data: { domainPermission: 'sustainability.disclosures.view' },
    loadChildren: () =>
      import('@marketplace/sustainability/disclosures/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
