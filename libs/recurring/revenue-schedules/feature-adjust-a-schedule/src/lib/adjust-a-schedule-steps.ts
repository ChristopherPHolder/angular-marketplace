import { FormStep } from '@marketplace/core/forms/util';

/** What “Adjust a schedule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Adjust a schedule',
    schema: {
      fields: [
        {
          name: 'subscriptionReference',
          label: 'Subscription reference',
          type: 'text',
          required: true,
        },
        {
          name: 'amountStillRecognise',
          label: 'Amount still to recognise',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'overMonths',
          label: 'Over months',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
