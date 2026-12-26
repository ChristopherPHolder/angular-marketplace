import { pagesOf } from '@marketplace/core/kinds/feature';

/** Agreeing on a price. */
export const routes = pagesOf(
  { domain: 'purchase/offers', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'make-an-offer',
      title: 'Make an offer',
      load: async () =>
        (await import('@marketplace/purchase/offers/feature-make-an-offer'))
          .MakeAnOfferPage,
    },
    {
      page: 'own',
      name: 'offer',
      title: 'Offer',
      needsId: true,
      load: async () =>
        (await import('@marketplace/purchase/offers/feature-offer')).OfferPage,
    },
    {
      page: 'own',
      name: 'my-offers',
      title: 'My offers',
      load: async () =>
        (await import('@marketplace/purchase/offers/feature-my-offers'))
          .MyOffersPage,
    },
  ],
);
