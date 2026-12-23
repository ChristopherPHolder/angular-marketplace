import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Reject a store order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Order',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Out of stock',
            'Damaged',
            'Closed today',
            'Cannot find it',
          ]),
        },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [{ name: 'saw', label: 'What you saw', type: 'long-text' }],
    },
  },
];
