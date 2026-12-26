import { pagesOf } from '@marketplace/core/kinds/feature';

/** Selling more for less. */
export const routes = pagesOf(
  { domain: 'selling/promotions', access: 'permission' },
  [
    {
      page: 'own',
      name: 'promotions',
      title: 'Promotions',
      load: async () =>
        (await import('@marketplace/selling/promotions/feature-promotions'))
          .PromotionsPage,
    },
    {
      page: 'own',
      name: 'create-a-promotion',
      title: 'Create a promotion',
      load: async () =>
        (
          await import(
            '@marketplace/selling/promotions/feature-create-a-promotion'
          )
        ).CreateAPromotionPage,
    },
  ],
);
