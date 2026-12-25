import { pagesOf } from '@marketplace/core/kinds/feature';

/** How a seller is doing, in one page. */
export const routes = pagesOf(
  { domain: 'insights/summary', access: 'permission' },
  [
    {
      page: 'own',
      name: 'insights-home',
      title: 'How your shop is doing',
      load: async () =>
        (await import('@marketplace/insights/summary/feature-insights-home'))
          .InsightsHomePage,
    },
  ],
);
