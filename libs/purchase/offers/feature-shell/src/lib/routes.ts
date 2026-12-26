import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { OFFER_VIEWS } from '@marketplace/entities/offer/ui';

/** Agreeing on a price. */
export const routes = pagesOf(
  {
    domain: 'purchase/offers',
    access: 'signed-in',
    store: OffersStore,
    views: OFFER_VIEWS,
    oneByOne: true,
    actions: [
      {
        name: 'checkout.start',
        label: 'Go to checkout',
        icon: 'credit-card',
        isMain: true,
        onlyWhen: ['accepted'],
      },
    ],
  },
  [
    {
      page: 'create',
      name: 'make-an-offer',
      title: 'Make an offer',
      intro: 'A fair offer gets an answer sooner.',
      submit: 'Send the offer',
      done: 'Your offer is on its way. The seller has two days to answer.',
      about: 'listing',
    },
    {
      page: 'detail',
      name: 'offer',
      title: 'Offer',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'list',
      name: 'my-offers',
      title: 'My offers',
      intro: 'The offers you made, and what came back.',
    },
  ],
);
