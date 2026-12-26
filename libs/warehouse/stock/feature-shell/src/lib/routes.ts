import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** How much there is of everything. */
export const routes = pagesOf(
  {
    domain: 'warehouse/stock',
    access: 'permission',
    store: StockStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'stock',
      title: 'Stock',
      intro: 'Everything on the shelves, what is promised, and what runs low.',
    },
    {
      page: 'detail',
      name: 'stock-item',
      title: 'Stock item',
    },
    {
      page: 'ask',
      name: 'correct-the-stock',
      title: 'Correct the stock',
      intro: 'Only for what you have counted yourself.',
      submit: 'Correct it',
      done: 'Corrected. The change is noted with your name.',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              { name: 'place', label: 'Place', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'The count',
          schema: {
            fields: [
              {
                name: 'countedNow',
                label: 'Counted now',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              {
                name: 'whyDiffer',
                label: 'Why does it differ?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Counting error',
                  'Damaged',
                  'Lost',
                  'Found again',
                ]),
              },
              { name: 'note', label: 'A note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
