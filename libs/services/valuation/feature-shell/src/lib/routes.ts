import { pagesOf } from '@marketplace/core/kinds/feature';

/** What something is worth. */
export const routes = pagesOf({ domain: 'services/valuation' }, [
  {
    page: 'own',
    name: 'value-my-item',
    title: 'Value my item',
    load: async () =>
      (await import('@marketplace/services/valuation/feature-value-my-item'))
        .ValueMyItemPage,
  },
]);
