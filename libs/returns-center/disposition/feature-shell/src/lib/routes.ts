import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DispositionStore } from '@marketplace/returns-center/disposition/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** What happens to goods after inspection. */
export const routes = pagesOf(
  {
    domain: 'returns-center/disposition',
    access: 'permission',
    store: DispositionStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'disposition-lots',
      title: 'Disposition lots',
      intro: 'Goods grouped by what will happen to them.',
    },
    {
      page: 'detail',
      name: 'disposition-lot',
      title: 'Disposition lot',
    },
    {
      page: 'ask',
      name: 'choose-a-disposition',
      title: 'Choose a disposition',
      intro: 'Resell, repair, give or throw away.',
      submit: 'Confirm',
      done: 'The goods move where you decided.',
      steps: [
        {
          name: 'Goods',
          schema: {
            fields: [
              {
                name: 'lotItemNumber',
                label: 'Lot or item number',
                type: 'text',
                required: true,
              },
              {
                name: 'route',
                label: 'Route',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Back to stock',
                  'Sell as used',
                  'Repair',
                  'Donate',
                  'Recycle',
                ]),
              },
            ],
          },
        },
        {
          name: 'Value',
          schema: {
            fields: [
              {
                name: 'expectedValue',
                label: 'Expected value',
                type: 'number',
                min: 0,
                max: 100000,
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'recovered-value',
      title: 'Recovered value',
      intro: 'How much of the price came back through each route.',
    },
    {
      page: 'ask',
      name: 'send-to-a-liquidator',
      title: 'Send to a liquidator',
      intro: 'Clear what isn’t worth handling one by one.',
      submit: 'Send the lot',
      done: 'The liquidator gets the list.',
      steps: [
        {
          name: 'Lot',
          schema: {
            fields: [
              {
                name: 'lotName',
                label: 'Lot name',
                type: 'text',
                required: true,
              },
              {
                name: 'liquidator',
                label: 'Liquidator',
                type: 'text',
                required: true,
              },
              {
                name: 'lowestPriceAccepted',
                label: 'Lowest price accepted',
                type: 'number',
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
        {
          name: 'Pickup',
          schema: {
            fields: [{ name: 'collect', label: 'Collect on', type: 'date' }],
          },
        },
      ],
    },
  ],
);
