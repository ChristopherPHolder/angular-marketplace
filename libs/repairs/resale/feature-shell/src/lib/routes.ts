import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ResaleStore } from '@marketplace/repairs/resale/data-access';
import { REPAIR_VIEWS } from '@marketplace/entities/repair/ui';

/** Selling what was repaired or taken back. */
export const routes = pagesOf(
  {
    domain: 'repairs/resale',
    access: 'permission',
    store: ResaleStore,
    views: REPAIR_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ready-to-sell',
      title: 'Ready to sell',
      intro: 'Graded things that can go on sale.',
      always: { status: 'ready' },
    },
    {
      page: 'ask',
      name: 'put-it-up-for-sale',
      title: 'Put it up for sale',
      intro: 'A title, a price and the grade it got.',
      submit: 'Put it on sale',
      done: 'It goes on sale after a look.',
      about: 'listing',
      steps: [
        {
          name: 'Offer',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'price',
                label: 'Price',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'grade',
                label: 'Grade',
                type: 'choice',
                required: true,
                options: toOptions(['Like new', 'Very good', 'Good', 'Fair']),
              },
            ],
          },
        },
        {
          name: 'Text',
          schema: {
            fields: [
              {
                name: 'buyerShouldKnow',
                label: 'What a buyer should know',
                type: 'long-text',
              },
              {
                name: 'sellWarranty',
                label: 'Sell with warranty',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
