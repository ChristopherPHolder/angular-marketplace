import { pagesOf } from '@marketplace/core/kinds/feature';

/** Prices that follow the market. */
export const routes = pagesOf(
  { domain: 'selling/repricing', access: 'permission' },
  [
    {
      page: 'own',
      name: 'pricing-rules',
      title: 'Pricing rules',
      load: async () =>
        (await import('@marketplace/selling/repricing/feature-pricing-rules'))
          .PricingRulesPage,
    },
    {
      page: 'own',
      name: 'price-suggestions',
      title: 'Price suggestions',
      load: async () =>
        (
          await import(
            '@marketplace/selling/repricing/feature-price-suggestions'
          )
        ).PriceSuggestionsPage,
    },
  ],
);
