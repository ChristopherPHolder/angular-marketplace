import { pagesOf } from '@marketplace/core/kinds/feature';
import { StoreStockStore } from '@marketplace/stores/store-stock/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** What a store has on hand. */
export const routes = pagesOf(
  {
    domain: 'stores/store-stock',
    access: 'permission',
    store: StoreStockStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'stock-in-this-store',
      title: 'Stock in this store',
      intro: 'What is on the floor and in the back room.',
    },
    {
      page: 'ask',
      name: 'ask-another-store',
      title: 'Ask another store',
      intro: 'Say who it is for, so they know how urgent it is.',
      submit: 'Ask for it',
      done: 'Asked. They answer within a day.',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              { name: 'item', label: 'Item', type: 'text', required: true },
              {
                name: 'many',
                label: 'How many',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
            ],
          },
        },
        {
          name: 'Where and when',
          schema: {
            fields: [
              {
                name: 'whichStore',
                label: 'Which store',
                type: 'text',
                required: true,
              },
              { name: 'neededBy', label: 'Needed by', type: 'date' },
              {
                name: 'waitingCustomer',
                label: 'For a waiting customer',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
