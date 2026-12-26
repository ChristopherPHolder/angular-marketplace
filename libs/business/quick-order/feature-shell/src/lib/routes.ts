import { pagesOf } from '@marketplace/core/kinds/feature';
import { QuickOrderStore } from '@marketplace/business/quick-order/data-access';

/** Ordering by article number. */
export const routes = pagesOf(
  {
    domain: 'business/quick-order',
    access: 'signed-in',
    store: QuickOrderStore,
  },
  [
    {
      page: 'ask',
      name: 'quick-order',
      title: 'Quick order',
      intro: 'Paste numbers and amounts, one line each.',
      submit: 'Add to bag',
      done: 'It is in your bag.',
      about: 'listing',
      steps: [
        {
          name: 'Lines',
          schema: {
            fields: [
              {
                name: 'articleNumbersAmounts',
                label: 'Article numbers and amounts',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Delivery',
          schema: {
            fields: [
              { name: 'reference', label: 'Your reference', type: 'text' },
              { name: 'deliver', label: 'Deliver on', type: 'date' },
              {
                name: 'sendEverythingOnce',
                label: 'Send everything at once',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
