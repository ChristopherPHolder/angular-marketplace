// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'overview',
    canMatch: [moduleGuard('orders/overview')],
    loadChildren: () =>
      import('@marketplace/orders/overview/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'protection',
    canMatch: [moduleGuard('orders/protection')],
    loadChildren: () =>
      import('@marketplace/orders/protection/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'history',
    canMatch: [moduleGuard('orders/history')],
    loadChildren: () =>
      import('@marketplace/orders/history/feature-shell').then((m) => m.routes),
  },
  {
    path: 'delivery',
    canMatch: [moduleGuard('orders/delivery')],
    loadChildren: () =>
      import('@marketplace/orders/delivery/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'returns',
    canMatch: [moduleGuard('orders/returns')],
    loadChildren: () =>
      import('@marketplace/orders/returns/feature-shell').then((m) => m.routes),
  },
  {
    path: 'refunds',
    canMatch: [moduleGuard('orders/refunds')],
    loadChildren: () =>
      import('@marketplace/orders/refunds/feature-shell').then((m) => m.routes),
  },
  {
    path: 'claims',
    canMatch: [moduleGuard('orders/claims')],
    loadChildren: () =>
      import('@marketplace/orders/claims/feature-shell').then((m) => m.routes),
  },
  {
    path: 'cancellations',
    canMatch: [moduleGuard('orders/cancellations')],
    loadChildren: () =>
      import('@marketplace/orders/cancellations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'invoices',
    canMatch: [moduleGuard('orders/invoices')],
    loadChildren: () =>
      import('@marketplace/orders/invoices/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'handover',
    canMatch: [moduleGuard('orders/handover')],
    loadChildren: () =>
      import('@marketplace/orders/handover/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'warranties',
    canMatch: [moduleGuard('orders/warranties')],
    loadChildren: () =>
      import('@marketplace/orders/warranties/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
