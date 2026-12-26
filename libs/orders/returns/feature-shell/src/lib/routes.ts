import { pagesOf } from '@marketplace/core/kinds/feature';

/** Sending something back. */
export const routes = pagesOf(
  { domain: 'orders/returns', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'start-a-return',
      title: 'Start a return',
      load: async () =>
        (await import('@marketplace/orders/returns/feature-start-a-return'))
          .StartAReturnPage,
    },
    {
      page: 'own',
      name: 'return-label',
      title: 'Return label',
      needsId: true,
      load: async () =>
        (await import('@marketplace/orders/returns/feature-return-label'))
          .ReturnLabelPage,
    },
  ],
);
