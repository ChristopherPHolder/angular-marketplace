// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'bag',
    canMatch: [moduleGuard('purchase/bag')],
    loadChildren: () =>
      import('@marketplace/purchase/bag/feature-shell').then((m) => m.routes),
  },
  {
    path: 'offers',
    canMatch: [moduleGuard('purchase/offers')],
    loadChildren: () =>
      import('@marketplace/purchase/offers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'auctions',
    canMatch: [moduleGuard('purchase/auctions')],
    loadChildren: () =>
      import('@marketplace/purchase/auctions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'checkout',
    canMatch: [moduleGuard('purchase/checkout')],
    loadChildren: () =>
      import('@marketplace/purchase/checkout/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payments',
    canMatch: [moduleGuard('purchase/payments')],
    loadChildren: () =>
      import('@marketplace/purchase/payments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'vouchers',
    canMatch: [moduleGuard('purchase/vouchers')],
    loadChildren: () =>
      import('@marketplace/purchase/vouchers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'gift-cards',
    canMatch: [moduleGuard('purchase/gift-cards')],
    loadChildren: () =>
      import('@marketplace/purchase/gift-cards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reservations',
    canMatch: [moduleGuard('purchase/reservations')],
    loadChildren: () =>
      import('@marketplace/purchase/reservations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'subscriptions',
    canMatch: [moduleGuard('purchase/subscriptions')],
    loadChildren: () =>
      import('@marketplace/purchase/subscriptions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'escrow',
    canMatch: [moduleGuard('purchase/escrow')],
    loadChildren: () =>
      import('@marketplace/purchase/escrow/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'contracts',
    canMatch: [moduleGuard('purchase/contracts')],
    loadChildren: () =>
      import('@marketplace/purchase/contracts/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
