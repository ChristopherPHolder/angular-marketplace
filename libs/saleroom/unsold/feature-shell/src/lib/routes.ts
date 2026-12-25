import { pagesOf } from '@marketplace/core/kinds/feature';
import { UnsoldStore } from '@marketplace/saleroom/unsold/data-access';
import { LOT_VIEWS } from '@marketplace/entities/lot/ui';

/** What did not sell. */
export const routes = pagesOf(
  {
    domain: 'saleroom/unsold',
    access: 'permission',
    store: UnsoldStore,
    views: LOT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'unsold-lots',
      title: 'Unsold lots',
      intro: 'Lots that can still be bought.',
      always: { status: 'unsold' },
    },
    {
      page: 'ask',
      name: 'offer-after-the-sale',
      title: 'Offer after the sale',
      intro: 'Name your price for a lot that did not sell.',
      submit: 'Make the offer',
      done: 'The owner is asked. You hear within two days.',
      about: 'offer',
      steps: [
        {
          name: 'Offer',
          schema: {
            fields: [
              {
                name: 'lotNumber',
                label: 'Lot number',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
              {
                name: 'price',
                label: 'Your price',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
              { name: 'message', label: 'Message', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
