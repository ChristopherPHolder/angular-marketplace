import { pagesOf } from '@marketplace/core/kinds/feature';

/** What happens when something goes wrong. */
export const routes = pagesOf({ domain: 'orders/protection' }, [
  {
    page: 'own',
    name: 'buyer-protection',
    title: 'Buyer protection',
    load: async () =>
      (await import('@marketplace/orders/protection/feature-buyer-protection'))
        .BuyerProtectionPage,
  },
]);
