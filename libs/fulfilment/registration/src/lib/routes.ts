// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('fulfilment/home')],
    data: { domainPermission: 'fulfilment.home.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sourcing-rules',
    canMatch: [moduleGuard('fulfilment/sourcing-rules')],
    data: { domainPermission: 'fulfilment.sourcing-rules.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/sourcing-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'nodes',
    canMatch: [moduleGuard('fulfilment/nodes')],
    data: { domainPermission: 'fulfilment.nodes.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/nodes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'availability-promise',
    canMatch: [moduleGuard('fulfilment/availability-promise')],
    data: { domainPermission: 'fulfilment.availability-promise.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/availability-promise/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'splits',
    canMatch: [moduleGuard('fulfilment/splits')],
    data: { domainPermission: 'fulfilment.splits.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/splits/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'backorders',
    canMatch: [moduleGuard('fulfilment/backorders')],
    data: { domainPermission: 'fulfilment.backorders.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/backorders/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'preorders',
    canMatch: [moduleGuard('fulfilment/preorders')],
    data: { domainPermission: 'fulfilment.preorders.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/preorders/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'store-fulfilment',
    canMatch: [moduleGuard('fulfilment/store-fulfilment')],
    data: { domainPermission: 'fulfilment.store-fulfilment.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/store-fulfilment/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'dropship',
    canMatch: [moduleGuard('fulfilment/dropship')],
    data: { domainPermission: 'fulfilment.dropship.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/dropship/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'exceptions',
    canMatch: [moduleGuard('fulfilment/exceptions')],
    data: { domainPermission: 'fulfilment.exceptions.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/exceptions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pickup-network',
    canMatch: [moduleGuard('fulfilment/pickup-network')],
    data: { domainPermission: 'fulfilment.pickup-network.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/pickup-network/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'peak-readiness',
    canMatch: [moduleGuard('fulfilment/peak-readiness')],
    data: { domainPermission: 'fulfilment.peak-readiness.view' },
    loadChildren: () =>
      import('@marketplace/fulfilment/peak-readiness/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
