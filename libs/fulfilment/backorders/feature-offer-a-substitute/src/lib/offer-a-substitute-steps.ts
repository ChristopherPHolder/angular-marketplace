import { FormStep } from '@marketplace/core/forms/util';

/** What “Offer a substitute” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Substitute',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'itemOffered',
          label: 'Item offered',
          type: 'text',
          required: true,
        },
        {
          name: 'priceDifference',
          label: 'Price difference',
          type: 'number',
          min: -10000,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Message',
    schema: {
      fields: [
        {
          name: 'wordsCustomer',
          label: 'Words to the customer',
          type: 'long-text',
        },
      ],
    },
  },
];
