import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Take payment on site” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Take payment on site',
    schema: {
      fields: [
        {
          name: 'invoiceSettle',
          label: 'Invoice to settle',
          type: 'text',
          required: true,
        },
        {
          name: 'amountReceived',
          label: 'Amount received',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'methodUsed',
          label: 'Method used',
          type: 'choice',
          required: true,
          options: toOptions(['Card', 'Cash', 'Bank transfer']),
        },
      ],
    },
  },
];
