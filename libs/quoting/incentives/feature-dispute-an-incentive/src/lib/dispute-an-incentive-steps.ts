import { FormStep } from '@marketplace/core/forms/util';

/** What “Dispute an incentive” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Dispute an incentive',
    schema: {
      fields: [
        {
          name: 'payoutReference',
          label: 'Payout reference',
          type: 'text',
          required: true,
        },
        {
          name: 'expectedAmount',
          label: 'Expected amount',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'wrong',
          label: 'What is wrong?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
