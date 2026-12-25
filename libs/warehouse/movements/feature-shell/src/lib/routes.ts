import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MovementsStore } from '@marketplace/warehouse/movements/data-access';
import { STOCK_MOVEMENT_VIEWS } from '@marketplace/entities/stock-movement/ui';

/** Every time something changes its place. */
export const routes = pagesOf(
  {
    domain: 'warehouse/movements',
    access: 'permission',
    store: MovementsStore,
    views: STOCK_MOVEMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'stock-movements',
      title: 'Stock movements',
      intro: 'Goods in, sales, moves and write-offs, newest first.',
    },
    {
      page: 'ask',
      name: 'move-goods',
      title: 'Move goods',
      intro: 'Scan the place you take from, then the place you put to.',
      submit: 'Move them',
      done: 'Noted. The stock shows the new place.',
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
              {
                name: 'many',
                label: 'How many',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Where',
          schema: {
            fields: [
              {
                name: 'fromWhichPlace',
                label: 'From which place',
                type: 'text',
                required: true,
              },
              {
                name: 'whichPlace',
                label: 'To which place',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                options: toOptions([
                  'Make room',
                  'Restock the shop',
                  'Keep it cool',
                  'Something else',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
