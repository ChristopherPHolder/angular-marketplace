import { pagesOf } from '@marketplace/core/kinds/feature';

/** What buyers would pay. */
export const routes = pagesOf(
  { domain: 'selling/offers-received', access: 'permission' },
  [
    {
      page: 'own',
      name: 'offers-received',
      title: 'Offers received',
      load: async () =>
        (
          await import(
            '@marketplace/selling/offers-received/feature-offers-received'
          )
        ).OffersReceivedPage,
    },
    {
      page: 'own',
      name: 'answer-an-offer',
      title: 'Answer an offer',
      needsId: true,
      load: async () =>
        (
          await import(
            '@marketplace/selling/offers-received/feature-answer-an-offer'
          )
        ).AnswerAnOfferPage,
    },
  ],
);
