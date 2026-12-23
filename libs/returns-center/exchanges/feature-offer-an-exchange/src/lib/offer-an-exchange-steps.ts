import { FormStep } from '@marketplace/core/forms/util';

/** What “Offer an exchange” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Exchange',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        { name: 'newItem', label: 'New item', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'differencePay',
          label: 'Difference to pay',
          type: 'number',
          min: -10000,
          max: 10000,
        },
        { name: 'offerHoldsUntil', label: 'Offer holds until', type: 'date' },
      ],
    },
  },
];
