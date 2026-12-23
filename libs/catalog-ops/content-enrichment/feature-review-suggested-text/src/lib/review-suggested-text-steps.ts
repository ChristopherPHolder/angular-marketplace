import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Review suggested text” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Review suggested text',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions(['Accept', 'Edit', 'Reject']),
        },
        { name: 'editedText', label: 'Edited text', type: 'long-text' },
      ],
    },
  },
];
