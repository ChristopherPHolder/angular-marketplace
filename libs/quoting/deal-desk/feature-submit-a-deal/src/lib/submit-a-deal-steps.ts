import { FormStep } from '@marketplace/core/forms/util';

/** What “Submit a deal” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Submit a deal',
    schema: {
      fields: [
        {
          name: 'quoteNumber',
          label: 'Quote number',
          type: 'text',
          required: true,
        },
        {
          name: 'unusual',
          label: 'What is unusual?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'discountPercent',
          label: 'Discount in percent',
          type: 'number',
          min: 0,
          max: 80,
        },
        {
          name: 'decisionNeededBy',
          label: 'Decision needed by',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
