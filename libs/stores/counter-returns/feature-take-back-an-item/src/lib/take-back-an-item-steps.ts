import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Take back an item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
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
];
