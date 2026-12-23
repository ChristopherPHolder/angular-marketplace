// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'overview',
    canMatch: [moduleGuard('selling/overview')],
    data: { domainPermission: 'selling.overview.view' },
    loadChildren: () =>
      import('@marketplace/selling/overview/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'onboarding',
    canMatch: [moduleGuard('selling/onboarding')],
    loadChildren: () =>
      import('@marketplace/selling/onboarding/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'editor',
    canMatch: [moduleGuard('selling/editor')],
    data: { domainPermission: 'selling.editor.view' },
    loadChildren: () =>
      import('@marketplace/selling/editor/feature-shell').then((m) => m.routes),
  },
  {
    path: 'inventory',
    canMatch: [moduleGuard('selling/inventory')],
    data: { domainPermission: 'selling.inventory.view' },
    loadChildren: () =>
      import('@marketplace/selling/inventory/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sales',
    canMatch: [moduleGuard('selling/sales')],
    data: { domainPermission: 'selling.sales.view' },
    loadChildren: () =>
      import('@marketplace/selling/sales/feature-shell').then((m) => m.routes),
  },
  {
    path: 'repricing',
    canMatch: [moduleGuard('selling/repricing')],
    data: { domainPermission: 'selling.repricing.view' },
    loadChildren: () =>
      import('@marketplace/selling/repricing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'promotions',
    canMatch: [moduleGuard('selling/promotions')],
    data: { domainPermission: 'selling.promotions.view' },
    loadChildren: () =>
      import('@marketplace/selling/promotions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'shopfront',
    canMatch: [moduleGuard('selling/shopfront')],
    data: { domainPermission: 'selling.shopfront.view' },
    loadChildren: () =>
      import('@marketplace/selling/shopfront/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reputation',
    canMatch: [moduleGuard('selling/reputation')],
    data: { domainPermission: 'selling.reputation.view' },
    loadChildren: () =>
      import('@marketplace/selling/reputation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'shipping',
    canMatch: [moduleGuard('selling/shipping')],
    data: { domainPermission: 'selling.shipping.view' },
    loadChildren: () =>
      import('@marketplace/selling/shipping/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'returns-received',
    canMatch: [moduleGuard('selling/returns-received')],
    data: { domainPermission: 'selling.returns-received.view' },
    loadChildren: () =>
      import('@marketplace/selling/returns-received/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'offers-received',
    canMatch: [moduleGuard('selling/offers-received')],
    data: { domainPermission: 'selling.offers-received.view' },
    loadChildren: () =>
      import('@marketplace/selling/offers-received/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'team',
    canMatch: [moduleGuard('selling/team')],
    data: { domainPermission: 'selling.team.view' },
    loadChildren: () =>
      import('@marketplace/selling/team/feature-shell').then((m) => m.routes),
  },
  {
    path: 'plans',
    canMatch: [moduleGuard('selling/plans')],
    data: { domainPermission: 'selling.plans.view' },
    loadChildren: () =>
      import('@marketplace/selling/plans/feature-shell').then((m) => m.routes),
  },
];
