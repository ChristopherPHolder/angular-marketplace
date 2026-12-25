import { pagesOf } from '@marketplace/core/kinds/feature';

/** What somebody ordered so far. */
export const routes = pagesOf(
  { domain: 'orders/history', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'orders',
      title: 'Orders',
      load: async () =>
        (await import('@marketplace/orders/history/feature-orders')).OrdersPage,
    },
    {
      page: 'own',
      name: 'order',
      title: 'Order',
      needsId: true,
      load: async () =>
        (await import('@marketplace/orders/history/feature-order')).OrderPage,
    },
    {
      page: 'own',
      name: 'buy-again',
      title: 'Buy again',
      load: async () =>
        (await import('@marketplace/orders/history/feature-buy-again'))
          .BuyAgainPage,
    },
  ],
);
