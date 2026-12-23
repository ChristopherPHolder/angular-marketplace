import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Refund a fee” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Fee',
    schema: {
      fields: [
        {
          name: 'invoiceNumber',
          label: 'Invoice number',
          type: 'text',
          required: true,
        },
        {
          name: 'amountEuro',
          label: 'Amount in euro',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Listing rejected',
            'Charged twice',
            'Technical fault',
            'Goodwill',
          ]),
        },
      ],
    },
  },
];
