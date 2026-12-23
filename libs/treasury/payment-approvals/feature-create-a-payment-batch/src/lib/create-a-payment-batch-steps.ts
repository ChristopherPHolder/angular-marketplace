import { FormStep } from '@marketplace/core/forms/util';

/** What “Create a payment batch” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a payment batch',
    schema: {
      fields: [
        {
          name: 'batchTitle',
          label: 'Batch title',
          type: 'text',
          required: true,
        },
        {
          name: 'payItemsDue',
          label: 'Pay items due by',
          type: 'date',
          required: true,
        },
        {
          name: 'highestSingleAmount',
          label: 'Highest single amount',
          type: 'number',
          min: 1,
          max: 10000000,
        },
      ],
    },
  },
];
