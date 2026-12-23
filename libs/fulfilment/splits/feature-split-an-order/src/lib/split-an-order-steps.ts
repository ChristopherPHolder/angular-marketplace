import { FormStep } from '@marketplace/core/forms/util';

/** What “Split an order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Split',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'linesSecondParcel',
          label: 'Lines for the second parcel',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Cost',
    schema: {
      fields: [
        {
          name: 'customerPaysExtra',
          label: 'Customer pays the extra',
          type: 'yes-no',
        },
      ],
    },
  },
];
