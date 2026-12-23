import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Agreed quantities that are called off over time.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/blanket-orders'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Blanket orders',
        resolve: {
          page: pageLayout('procurement/blanket-orders/blanket-orders'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/blanket-orders/feature-blanket-orders'
            )
          ).BlanketOrdersPage,
      },
      {
        path: 'blanket-order/:id',
        title: 'Blanket order',
        resolve: {
          page: pageLayout('procurement/blanket-orders/blanket-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/blanket-orders/feature-blanket-order'
            )
          ).BlanketOrderPage,
      },
      {
        path: 'set-up-a-blanket-order',
        title: 'Set up a blanket order',
        resolve: {
          page: pageLayout('procurement/blanket-orders/set-up-a-blanket-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/blanket-orders/feature-set-up-a-blanket-order'
            )
          ).SetUpABlanketOrderPage,
      },
      {
        path: 'blanket-consumption',
        title: 'Blanket consumption',
        resolve: {
          page: pageLayout('procurement/blanket-orders/blanket-consumption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/blanket-orders/feature-blanket-consumption'
            )
          ).BlanketConsumptionPage,
      },
      {
        path: 'call-off-a-quantity',
        title: 'Call off a quantity',
        resolve: {
          page: pageLayout('procurement/blanket-orders/call-off-a-quantity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/blanket-orders/feature-call-off-a-quantity'
            )
          ).CallOffAQuantityPage,
      },
    ],
  },
];
