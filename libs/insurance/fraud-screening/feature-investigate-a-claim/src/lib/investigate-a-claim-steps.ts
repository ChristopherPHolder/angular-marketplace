import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Investigate a claim” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'File',
    schema: {
      fields: [
        {
          name: 'claimNumber',
          label: 'Claim number',
          type: 'text',
          required: true,
        },
        {
          name: 'suspicion',
          label: 'Suspicion',
          type: 'choice',
          required: true,
          options: toOptions([
            'Staged damage',
            'Claimed twice',
            'Bought after the loss',
            'False documents',
          ]),
        },
      ],
    },
  },
  {
    name: 'Plan',
    schema: {
      fields: [
        {
          name: 'check',
          label: 'What to check',
          type: 'long-text',
          required: true,
        },
        { name: 'holdPayment', label: 'Hold payment', type: 'yes-no' },
      ],
    },
  },
];
