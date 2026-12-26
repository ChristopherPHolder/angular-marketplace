import { pagesOf } from '@marketplace/core/kinds/feature';

/** What buyers think of a seller. */
export const routes = pagesOf(
  { domain: 'selling/reputation', access: 'permission' },
  [
    {
      page: 'own',
      name: 'reputation',
      title: 'Reputation',
      load: async () =>
        (await import('@marketplace/selling/reputation/feature-reputation'))
          .ReputationPage,
    },
    {
      page: 'own',
      name: 'reviews-received',
      title: 'Reviews received',
      load: async () =>
        (
          await import(
            '@marketplace/selling/reputation/feature-reviews-received'
          )
        ).ReviewsReceivedPage,
    },
  ],
);
