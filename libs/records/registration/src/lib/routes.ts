// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'people',
    data: { domainPermission: 'records.people.view' },
    loadChildren: () =>
      import('@marketplace/records/people/feature-shell').then((m) => m.routes),
  },
  {
    path: 'catalog',
    data: { domainPermission: 'records.catalog.view' },
    loadChildren: () =>
      import('@marketplace/records/catalog/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sales',
    data: { domainPermission: 'records.sales.view' },
    loadChildren: () =>
      import('@marketplace/records/sales/feature-shell').then((m) => m.routes),
  },
  {
    path: 'money',
    data: { domainPermission: 'records.money.view' },
    loadChildren: () =>
      import('@marketplace/records/money/feature-shell').then((m) => m.routes),
  },
  {
    path: 'stock',
    data: { domainPermission: 'records.stock.view' },
    loadChildren: () =>
      import('@marketplace/records/stock/feature-shell').then((m) => m.routes),
  },
  {
    path: 'logistics',
    data: { domainPermission: 'records.logistics.view' },
    loadChildren: () =>
      import('@marketplace/records/logistics/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'auctions',
    data: { domainPermission: 'records.auctions.view' },
    loadChildren: () =>
      import('@marketplace/records/auctions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'outreach',
    data: { domainPermission: 'records.outreach.view' },
    loadChildren: () =>
      import('@marketplace/records/outreach/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'work',
    data: { domainPermission: 'records.work.view' },
    loadChildren: () =>
      import('@marketplace/records/work/feature-shell').then((m) => m.routes),
  },
  {
    path: 'governance',
    data: { domainPermission: 'records.governance.view' },
    loadChildren: () =>
      import('@marketplace/records/governance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'technology',
    data: { domainPermission: 'records.technology.view' },
    loadChildren: () =>
      import('@marketplace/records/technology/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
