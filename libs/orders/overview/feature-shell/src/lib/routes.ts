import { pagesOf } from '@marketplace/core/kinds/feature';

/** Everything somebody bought, at a glance. */
export const routes = pagesOf(
  { domain: 'orders/overview', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'my-purchases',
      title: 'My purchases',
      load: async () =>
        (await import('@marketplace/orders/overview/feature-my-purchases'))
          .MyPurchasesPage,
    },
  ],
);
