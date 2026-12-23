import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record a dealer payment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a dealer payment',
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
          min: 1,
          max: 1000000,
        },
        {
          name: 'received',
          label: 'Received on',
          type: 'date',
          required: true,
        },
        {
          name: 'came',
          label: 'How it came',
          type: 'choice',
          options: toOptions(['Bank transfer', 'Cheque', 'Cash', 'Offset']),
        },
      ],
    },
  },
];
