import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What somebody ordered so far.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/history'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Orders',
        resolve: { page: pageLayout('orders/history/orders') },
        loadComponent: async () =>
          (await import('@marketplace/orders/history/feature-orders'))
            .OrdersPage,
      },
      {
        path: 'order/:id',
        title: 'Order',
        resolve: { page: pageLayout('orders/history/order') },
        loadComponent: async () =>
          (await import('@marketplace/orders/history/feature-order')).OrderPage,
      },
      {
        path: 'buy-again',
        title: 'Buy again',
        resolve: { page: pageLayout('orders/history/buy-again') },
        loadComponent: async () =>
          (await import('@marketplace/orders/history/feature-buy-again'))
            .BuyAgainPage,
      },
    ],
  },
];
