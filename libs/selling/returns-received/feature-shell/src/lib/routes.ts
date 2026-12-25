import { pagesOf } from '@marketplace/core/kinds/feature';

/** What comes back to a seller. */
export const routes = pagesOf(
  { domain: 'selling/returns-received', access: 'permission' },
  [
    {
      page: 'own',
      name: 'returns-to-handle',
      title: 'Returns to handle',
      load: async () =>
        (
          await import(
            '@marketplace/selling/returns-received/feature-returns-to-handle'
          )
        ).ReturnsToHandlePage,
    },
    {
      page: 'own',
      name: 'return-decision',
      title: 'Return decision',
      needsId: true,
      load: async () =>
        (
          await import(
            '@marketplace/selling/returns-received/feature-return-decision'
          )
        ).ReturnDecisionPage,
    },
  ],
);
