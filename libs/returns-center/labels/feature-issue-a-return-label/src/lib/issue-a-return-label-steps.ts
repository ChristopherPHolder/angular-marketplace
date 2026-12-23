import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Issue a return label” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Label',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'buyerEMail',
          label: 'Buyer e-mail',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Parcel',
    schema: {
      fields: [
        {
          name: 'weightKilograms',
          label: 'Weight in kilograms',
          type: 'number',
          required: true,
          min: 0,
          max: 40,
        },
        {
          name: 'carrier',
          label: 'Carrier',
          type: 'choice',
          options: toOptions([
            'Cheapest',
            'Nearest drop-off',
            'Courier pickup',
          ]),
        },
      ],
    },
  },
];
