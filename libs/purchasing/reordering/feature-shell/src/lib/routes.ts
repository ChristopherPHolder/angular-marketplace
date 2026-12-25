import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReorderingStore } from '@marketplace/purchasing/reordering/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** Ordering before the shelf is empty. */
export const routes = pagesOf(
  {
    domain: 'purchasing/reordering',
    access: 'permission',
    store: ReorderingStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'what-to-reorder',
      title: 'What to reorder',
      intro: 'What is at or below its reorder level.',
      always: { status: 'available' },
    },
    {
      page: 'settings',
      name: 'reorder-rules',
      title: 'Reorder rules',
      intro: 'These apply when an item has no rule of its own.',
      submit: 'Save the rules',
      done: 'Saved. Suggestions use these rules from tonight.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'reorderWhenDays',
                label: 'Reorder when days of stock fall below',
                type: 'number',
                required: true,
                min: 1,
                max: 90,
              },
              {
                name: 'safetyStockDays',
                label: 'Safety stock in days',
                type: 'number',
                min: 0,
                max: 60,
              },
            ],
          },
        },
        {
          name: 'How much',
          schema: {
            fields: [
              {
                name: 'orderEnoughMany',
                label: 'Order enough for how many days',
                type: 'number',
                required: true,
                min: 7,
                max: 180,
              },
              {
                name: 'roundUpFull',
                label: 'Round up to full boxes',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
