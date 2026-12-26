import { pagesOf } from '@marketplace/core/kinds/feature';

/** What somebody is about to buy. */
export const routes = pagesOf({ domain: 'purchase/bag' }, [
  {
    page: 'own',
    name: 'bag',
    title: 'Bag',
    load: async () =>
      (await import('@marketplace/purchase/bag/feature-bag')).BagPage,
  },
]);
