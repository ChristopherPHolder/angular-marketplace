import { pagesOf } from '@marketplace/core/kinds/feature';

/** What is still covered. */
export const routes = pagesOf(
  { domain: 'orders/warranties', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'warranties',
      title: 'Warranties',
      load: async () =>
        (await import('@marketplace/orders/warranties/feature-warranties'))
          .WarrantiesPage,
    },
  ],
);
