// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('planning/home')],
    data: { domainPermission: 'planning.home.view' },
    loadChildren: () =>
      import('@marketplace/planning/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'demand',
    canMatch: [moduleGuard('planning/demand')],
    data: { domainPermission: 'planning.demand.view' },
    loadChildren: () =>
      import('@marketplace/planning/demand/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supply',
    canMatch: [moduleGuard('planning/supply')],
    data: { domainPermission: 'planning.supply.view' },
    loadChildren: () =>
      import('@marketplace/planning/supply/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'inventory-targets',
    canMatch: [moduleGuard('planning/inventory-targets')],
    data: { domainPermission: 'planning.inventory-targets.view' },
    loadChildren: () =>
      import('@marketplace/planning/inventory-targets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'open-to-buy',
    canMatch: [moduleGuard('planning/open-to-buy')],
    data: { domainPermission: 'planning.open-to-buy.view' },
    loadChildren: () =>
      import('@marketplace/planning/open-to-buy/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'markdowns',
    canMatch: [moduleGuard('planning/markdowns')],
    data: { domainPermission: 'planning.markdowns.view' },
    loadChildren: () =>
      import('@marketplace/planning/markdowns/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'new-products',
    canMatch: [moduleGuard('planning/new-products')],
    data: { domainPermission: 'planning.new-products.view' },
    loadChildren: () =>
      import('@marketplace/planning/new-products/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'capacity',
    canMatch: [moduleGuard('planning/capacity')],
    data: { domainPermission: 'planning.capacity.view' },
    loadChildren: () =>
      import('@marketplace/planning/capacity/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'scenarios',
    canMatch: [moduleGuard('planning/scenarios')],
    data: { domainPermission: 'planning.scenarios.view' },
    loadChildren: () =>
      import('@marketplace/planning/scenarios/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-collaboration',
    canMatch: [moduleGuard('planning/supplier-collaboration')],
    data: { domainPermission: 'planning.supplier-collaboration.view' },
    loadChildren: () =>
      import('@marketplace/planning/supplier-collaboration/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'lead-times',
    canMatch: [moduleGuard('planning/lead-times')],
    data: { domainPermission: 'planning.lead-times.view' },
    loadChildren: () =>
      import('@marketplace/planning/lead-times/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'allocation-planning',
    canMatch: [moduleGuard('planning/allocation-planning')],
    data: { domainPermission: 'planning.allocation-planning.view' },
    loadChildren: () =>
      import('@marketplace/planning/allocation-planning/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
