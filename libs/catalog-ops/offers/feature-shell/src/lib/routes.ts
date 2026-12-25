import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OffersStore } from '@marketplace/catalog-ops/offers/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** What sellers offer for a product. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/offers',
    access: 'permission',
    store: OffersStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'offers',
      title: 'Offers',
      intro: 'Every offer, price and stock.',
    },
    {
      page: 'detail',
      name: 'offer',
      title: 'Offer',
    },
    {
      page: 'create',
      name: 'add-an-offer',
      title: 'Add an offer',
      intro: 'Sell an existing product.',
      submit: 'Add the offer',
      done: 'The offer goes to review.',
    },
    {
      page: 'overview',
      name: 'offer-competitiveness',
      title: 'Offer competitiveness',
      intro: 'Where your offers win and lose.',
      notes: [
        {
          heading: 'More than price',
          text: 'Delivery speed and stock matter too.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'update-offers-in-bulk',
      title: 'Update offers in bulk',
      intro: 'Change prices or stock for many offers.',
      submit: 'Update offers',
      done: 'The changes are being applied.',
      about: 'listing',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'whichOffers',
                label: 'Which offers?',
                type: 'choice',
                required: true,
                options: toOptions(['All live', 'One category', 'From a file']),
              },
              {
                name: 'priceChangePercent',
                label: 'Price change in percent',
                type: 'number',
                min: -50,
                max: 100,
              },
              {
                name: 'setStock',
                label: 'Set stock to',
                type: 'number',
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
