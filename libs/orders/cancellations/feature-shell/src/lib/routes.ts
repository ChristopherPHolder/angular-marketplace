import { pagesOf } from '@marketplace/core/kinds/feature';

/** Stopping an order in time. */
export const routes = pagesOf(
  { domain: 'orders/cancellations', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'cancel-an-order',
      title: 'Cancel an order',
      load: async () =>
        (
          await import(
            '@marketplace/orders/cancellations/feature-cancel-an-order'
          )
        ).CancelAnOrderPage,
    },
  ],
);
