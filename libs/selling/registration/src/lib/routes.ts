// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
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
    path: 'team',
    canMatch: [moduleGuard('selling/team')],
    data: { domainPermission: 'selling.team.view' },
    loadChildren: () =>
      import('@marketplace/selling/team/feature-shell').then((m) => m.routes),
  },
];
