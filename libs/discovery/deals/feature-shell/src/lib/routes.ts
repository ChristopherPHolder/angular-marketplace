import { pagesOf } from '@marketplace/core/kinds/feature';

/** What costs less than it did. */
export const routes = pagesOf({ domain: 'discovery/deals' }, [
  {
    page: 'own',
    name: 'deals',
    title: 'Deals',
    load: async () =>
      (await import('@marketplace/discovery/deals/feature-deals')).DealsPage,
  },
]);
