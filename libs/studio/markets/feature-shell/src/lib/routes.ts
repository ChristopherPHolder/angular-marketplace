import { pagesOf } from '@marketplace/core/kinds/feature';

/** The markets of a client. */
export const routes = pagesOf(
  { domain: 'studio/markets', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'markets',
      title: 'Markets',
      load: async () =>
        (await import('@marketplace/studio/markets/feature-markets'))
          .MarketsPage,
    },
    {
      page: 'own',
      name: 'market-settings',
      title: 'Market settings',
      load: async () =>
        (await import('@marketplace/studio/markets/feature-market-settings'))
          .MarketSettingsPage,
    },
    {
      page: 'own',
      name: 'create-a-market',
      title: 'Create a market',
      load: async () =>
        (await import('@marketplace/studio/markets/feature-create-a-market'))
          .CreateAMarketPage,
    },
    {
      page: 'own',
      name: 'set-up',
      title: 'Set up',
      load: async () =>
        (await import('@marketplace/studio/markets/feature-set-up')).SetUpPage,
    },
  ],
);
