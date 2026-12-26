import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TradeInStore } from '@marketplace/repairs/trade-in/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Giving back the old one for credit. */
export const routes = pagesOf(
  {
    domain: 'repairs/trade-in',
    access: 'signed-in',
    store: TradeInStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'ask',
      name: 'trade-in-an-item',
      title: 'Trade in an item',
      intro: 'Tell us about it, and we say what it is worth to us.',
      submit: 'See what we give',
      done: 'We look at it and name a price within a day.',
      about: 'listing',
      steps: [
        {
          name: 'Item',
          schema: {
            fields: [
              {
                name: 'whatIsIt',
                label: 'What is it?',
                type: 'text',
                required: true,
              },
              { name: 'brand', label: 'Brand', type: 'text' },
              {
                name: 'condition',
                label: 'Condition',
                type: 'choice',
                required: true,
                options: toOptions(['Like new', 'Good', 'Used', 'Broken']),
              },
            ],
          },
        },
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'getUs',
                label: 'How to get it to us',
                type: 'choice',
                required: true,
                options: toOptions([
                  'I bring it',
                  'Send me a label',
                  'Pick it up',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'list',
      name: 'my-trade-ins',
      title: 'My trade-ins',
      intro: 'Your offers, and what you said to them.',
      always: { kind: 'valuation' },
    },
  ],
);
