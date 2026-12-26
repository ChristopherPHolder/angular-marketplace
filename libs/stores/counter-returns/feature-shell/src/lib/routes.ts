import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CounterReturnsStore } from '@marketplace/stores/counter-returns/data-access';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Returns brought to the store. */
export const routes = pagesOf(
  {
    domain: 'stores/counter-returns',
    access: 'permission',
    store: CounterReturnsStore,
    views: CLAIM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'returns-at-the-counter',
      title: 'Returns at the counter',
      intro: 'What people brought back to the counter.',
    },
    {
      page: 'ask',
      name: 'take-back-an-item',
      title: 'Take back an item',
      intro: 'Look at the item together with the person who brought it.',
      submit: 'Take it back',
      done: 'Taken back. The money is on its way.',
      about: 'order',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'receiptNumber',
                label: 'Receipt number',
                type: 'text',
                required: true,
              },
              { name: 'item', label: 'Item', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'state',
                label: 'State',
                type: 'choice',
                required: true,
                options: toOptions(['As new', 'Used', 'Damaged']),
              },
              {
                name: 'giveBackAs',
                label: 'Give back as',
                type: 'choice',
                required: true,
                options: toOptions(['Cash', 'Card', 'Voucher', 'Another item']),
              },
            ],
          },
        },
      ],
    },
  ],
);
