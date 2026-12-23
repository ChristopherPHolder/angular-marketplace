import { FormStep } from '@marketplace/core/forms/util';

/** What “Match by hand” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pair',
    schema: {
      fields: [
        {
          name: 'bankLineReference',
          label: 'Bank line reference',
          type: 'text',
          required: true,
        },
        {
          name: 'paymentReference',
          label: 'Payment reference',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Difference',
    schema: {
      fields: [
        {
          name: 'explainAnyDifference',
          label: 'Explain any difference',
          type: 'long-text',
        },
      ],
    },
  },
];
