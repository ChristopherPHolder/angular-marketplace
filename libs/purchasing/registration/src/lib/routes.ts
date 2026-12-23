// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('purchasing/today')],
    data: { domainPermission: 'purchasing.today.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/today/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'suppliers',
    canMatch: [moduleGuard('purchasing/suppliers')],
    data: { domainPermission: 'purchasing.suppliers.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/suppliers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-prices',
    canMatch: [moduleGuard('purchasing/supplier-prices')],
    data: { domainPermission: 'purchasing.supplier-prices.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/supplier-prices/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'purchase-orders',
    canMatch: [moduleGuard('purchasing/purchase-orders')],
    data: { domainPermission: 'purchasing.purchase-orders.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/purchase-orders/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reordering',
    canMatch: [moduleGuard('purchasing/reordering')],
    data: { domainPermission: 'purchasing.reordering.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/reordering/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'approvals',
    canMatch: [moduleGuard('purchasing/approvals')],
    data: { domainPermission: 'purchasing.approvals.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/approvals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-bills',
    canMatch: [moduleGuard('purchasing/supplier-bills')],
    data: { domainPermission: 'purchasing.supplier-bills.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/supplier-bills/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'complaints',
    canMatch: [moduleGuard('purchasing/complaints')],
    data: { domainPermission: 'purchasing.complaints.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/complaints/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'agreements',
    canMatch: [moduleGuard('purchasing/agreements')],
    data: { domainPermission: 'purchasing.agreements.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/agreements/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-quality',
    canMatch: [moduleGuard('purchasing/supplier-quality')],
    data: { domainPermission: 'purchasing.supplier-quality.view' },
    loadChildren: () =>
      import('@marketplace/purchasing/supplier-quality/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
