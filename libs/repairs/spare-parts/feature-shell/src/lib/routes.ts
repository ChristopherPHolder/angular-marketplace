import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SparePartsStore } from '@marketplace/repairs/spare-parts/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** Parts for the workshop. */
export const routes = pagesOf(
  {
    domain: 'repairs/spare-parts',
    access: 'permission',
    store: SparePartsStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'spare-parts',
      title: 'Spare parts',
      intro: 'What is on the shelf, and what runs low.',
    },
    {
      page: 'ask',
      name: 'order-a-spare-part',
      title: 'Order a spare part',
      intro: 'Which part, how many, and for which job.',
      submit: 'Order it',
      done: 'It is ordered. You hear when it arrives.',
      steps: [
        {
          name: 'Part',
          schema: {
            fields: [
              {
                name: 'partNumber',
                label: 'Part number',
                type: 'text',
                required: true,
              },
              {
                name: 'many',
                label: 'How many?',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
              { name: 'repair', label: 'For repair', type: 'text' },
            ],
          },
        },
        {
          name: 'Delivery',
          schema: {
            fields: [
              { name: 'neededBy', label: 'Needed by', type: 'date' },
              {
                name: 'urgency',
                label: 'Urgency',
                type: 'choice',
                options: toOptions([
                  'Normal',
                  'Soon',
                  'The customer is waiting',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
