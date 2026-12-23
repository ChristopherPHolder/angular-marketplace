import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Open a return for a customer” asks, in the order it asks it. */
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
          name: 'itemComingBack',
          label: 'Item coming back',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Damaged',
            'Not as described',
            'Changed their mind',
            'Wrong item',
          ]),
        },
        {
          name: 'theyWant',
          label: 'What they want',
          type: 'choice',
          required: true,
          options: toOptions(['Refund', 'Replacement', 'Repair']),
        },
      ],
    },
  },
];
