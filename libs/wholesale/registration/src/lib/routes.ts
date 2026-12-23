// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('wholesale/home')],
    data: { domainPermission: 'wholesale.home.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'dealers',
    canMatch: [moduleGuard('wholesale/dealers')],
    data: { domainPermission: 'wholesale.dealers.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/dealers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'applications',
    canMatch: [moduleGuard('wholesale/applications')],
    data: { domainPermission: 'wholesale.applications.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/applications/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'line-sheets',
    canMatch: [moduleGuard('wholesale/line-sheets')],
    data: { domainPermission: 'wholesale.line-sheets.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/line-sheets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'order-grids',
    canMatch: [moduleGuard('wholesale/order-grids')],
    data: { domainPermission: 'wholesale.order-grids.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/order-grids/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'allocations',
    canMatch: [moduleGuard('wholesale/allocations')],
    data: { domainPermission: 'wholesale.allocations.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/allocations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pre-season',
    canMatch: [moduleGuard('wholesale/pre-season')],
    data: { domainPermission: 'wholesale.pre-season.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/pre-season/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'stock-orders',
    canMatch: [moduleGuard('wholesale/stock-orders')],
    data: { domainPermission: 'wholesale.stock-orders.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/stock-orders/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'consigned-stock',
    canMatch: [moduleGuard('wholesale/consigned-stock')],
    data: { domainPermission: 'wholesale.consigned-stock.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/consigned-stock/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'territory-rules',
    canMatch: [moduleGuard('wholesale/territory-rules')],
    data: { domainPermission: 'wholesale.territory-rules.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/territory-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'marketing-support',
    canMatch: [moduleGuard('wholesale/marketing-support')],
    data: { domainPermission: 'wholesale.marketing-support.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/marketing-support/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'dealer-finance',
    canMatch: [moduleGuard('wholesale/dealer-finance')],
    data: { domainPermission: 'wholesale.dealer-finance.view' },
    loadChildren: () =>
      import('@marketplace/wholesale/dealer-finance/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
