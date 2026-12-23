// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('saleroom/today')],
    data: { domainPermission: 'saleroom.today.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/today/feature-shell').then((m) => m.routes),
  },
  {
    path: 'sales',
    canMatch: [moduleGuard('saleroom/sales')],
    data: { domainPermission: 'saleroom.sales.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/sales/feature-shell').then((m) => m.routes),
  },
  {
    path: 'consignments',
    canMatch: [moduleGuard('saleroom/consignments')],
    data: { domainPermission: 'saleroom.consignments.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/consignments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'lots',
    canMatch: [moduleGuard('saleroom/lots')],
    data: { domainPermission: 'saleroom.lots.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/lots/feature-shell').then((m) => m.routes),
  },
  {
    path: 'catalogs',
    canMatch: [moduleGuard('saleroom/catalogs')],
    loadChildren: () =>
      import('@marketplace/saleroom/catalogs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'bidders',
    canMatch: [moduleGuard('saleroom/bidders')],
    data: { domainPermission: 'saleroom.bidders.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/bidders/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'live',
    canMatch: [moduleGuard('saleroom/live')],
    data: { domainPermission: 'saleroom.live.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/live/feature-shell').then((m) => m.routes),
  },
  {
    path: 'absentee-bids',
    canMatch: [moduleGuard('saleroom/absentee-bids')],
    data: { domainPermission: 'saleroom.absentee-bids.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/absentee-bids/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'settlement',
    canMatch: [moduleGuard('saleroom/settlement')],
    data: { domainPermission: 'saleroom.settlement.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/settlement/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'unsold',
    canMatch: [moduleGuard('saleroom/unsold')],
    data: { domainPermission: 'saleroom.unsold.view' },
    loadChildren: () =>
      import('@marketplace/saleroom/unsold/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
