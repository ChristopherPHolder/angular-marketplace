import { FormStep } from '@marketplace/core/forms/util';

/** What “Send a counter offer” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Send a counter offer',
    schema: {
      fields: [
        {
          name: 'quoteNumber',
          label: 'Quote number',
          type: 'text',
          required: true,
        },
        {
          name: 'newTotal',
          label: 'New total',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'changesThem',
          label: 'What changes for them?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
