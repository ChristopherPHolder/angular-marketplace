// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('procurement/home')],
    loadChildren: () =>
      import('@marketplace/procurement/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'guided-buying',
    canMatch: [moduleGuard('procurement/guided-buying')],
    loadChildren: () =>
      import('@marketplace/procurement/guided-buying/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'punchout',
    canMatch: [moduleGuard('procurement/punchout')],
    loadChildren: () =>
      import('@marketplace/procurement/punchout/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'hosted-catalogs',
    canMatch: [moduleGuard('procurement/hosted-catalogs')],
    loadChildren: () =>
      import('@marketplace/procurement/hosted-catalogs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'purchase-lists',
    canMatch: [moduleGuard('procurement/purchase-lists')],
    loadChildren: () =>
      import('@marketplace/procurement/purchase-lists/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'blanket-orders',
    canMatch: [moduleGuard('procurement/blanket-orders')],
    loadChildren: () =>
      import('@marketplace/procurement/blanket-orders/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'goods-receipt',
    canMatch: [moduleGuard('procurement/goods-receipt')],
    loadChildren: () =>
      import('@marketplace/procurement/goods-receipt/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'invoice-matching',
    canMatch: [moduleGuard('procurement/invoice-matching')],
    loadChildren: () =>
      import('@marketplace/procurement/invoice-matching/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'purchase-cards',
    canMatch: [moduleGuard('procurement/purchase-cards')],
    loadChildren: () =>
      import('@marketplace/procurement/purchase-cards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'delivery-points',
    canMatch: [moduleGuard('procurement/delivery-points')],
    loadChildren: () =>
      import('@marketplace/procurement/delivery-points/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'buyer-intake',
    canMatch: [moduleGuard('procurement/buyer-intake')],
    loadChildren: () =>
      import('@marketplace/procurement/buyer-intake/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'savings',
    canMatch: [moduleGuard('procurement/savings')],
    loadChildren: () =>
      import('@marketplace/procurement/savings/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
