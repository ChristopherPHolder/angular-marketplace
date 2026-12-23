import { FormStep } from '@marketplace/core/forms/util';

/** What “Try a rule on samples” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Try a rule on samples',
    schema: {
      fields: [
        { name: 'ruleName', label: 'Rule name', type: 'text', required: true },
        {
          name: 'sampleRowsOne',
          label: 'Sample rows, one per line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
