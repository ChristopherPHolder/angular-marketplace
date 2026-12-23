import { FormStep } from '@marketplace/core/forms/util';

/** What “Issue a cover” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Insured',
    schema: {
      fields: [
        {
          name: 'customerEMail',
          label: 'Customer e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'orderListingNumber',
          label: 'Order or listing number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Cover',
    schema: {
      fields: [
        { name: 'product', label: 'Product', type: 'text', required: true },
        { name: 'starts', label: 'Starts', type: 'date', required: true },
        {
          name: 'months',
          label: 'Months',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
      ],
    },
  },
];
