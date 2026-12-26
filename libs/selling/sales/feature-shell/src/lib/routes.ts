import { pagesOf } from '@marketplace/core/kinds/feature';

/** What a seller sold. */
export const routes = pagesOf(
  { domain: 'selling/sales', access: 'permission' },
  [
    {
      page: 'own',
      name: 'sales',
      title: 'Sales',
      load: async () =>
        (await import('@marketplace/selling/sales/feature-sales')).SalesPage,
    },
    {
      page: 'own',
      name: 'sale',
      title: 'Sale',
      needsId: true,
      load: async () =>
        (await import('@marketplace/selling/sales/feature-sale')).SalePage,
    },
  ],
);
