import { pagesOf } from '@marketplace/core/kinds/feature';

/** A seller's day. */
export const routes = pagesOf(
  { domain: 'selling/overview', access: 'permission' },
  [
    {
      page: 'own',
      name: 'seller-home',
      title: 'Seller home',
      load: async () =>
        (await import('@marketplace/selling/overview/feature-seller-home'))
          .SellerHomePage,
    },
  ],
);
