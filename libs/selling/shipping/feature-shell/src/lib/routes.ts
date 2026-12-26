import { pagesOf } from '@marketplace/core/kinds/feature';

/** Getting things on their way. */
export const routes = pagesOf(
  { domain: 'selling/shipping', access: 'permission' },
  [
    {
      page: 'own',
      name: 'shipping-profiles',
      title: 'Shipping profiles',
      load: async () =>
        (
          await import(
            '@marketplace/selling/shipping/feature-shipping-profiles'
          )
        ).ShippingProfilesPage,
    },
    {
      page: 'own',
      name: 'shipping-labels',
      title: 'Shipping labels',
      load: async () =>
        (await import('@marketplace/selling/shipping/feature-shipping-labels'))
          .ShippingLabelsPage,
    },
  ],
);
