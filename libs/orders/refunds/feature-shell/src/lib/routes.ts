import { pagesOf } from '@marketplace/core/kinds/feature';

/** Getting money back. */
export const routes = pagesOf(
  { domain: 'orders/refunds', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'refunds',
      title: 'Refunds',
      load: async () =>
        (await import('@marketplace/orders/refunds/feature-refunds'))
          .RefundsPage,
    },
    {
      page: 'own',
      name: 'refund',
      title: 'Refund',
      needsId: true,
      load: async () =>
        (await import('@marketplace/orders/refunds/feature-refund')).RefundPage,
    },
  ],
);
