import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Approve a price change” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Approve a price change',
    schema: {
      fields: [
        {
          name: 'changeReference',
          label: 'Change reference',
          type: 'text',
          required: true,
        },
        {
          name: 'decision',
          label: 'Decision',
          type: 'choice',
          required: true,
          options: toOptions(['Approve', 'Send back']),
        },
        { name: 'comment', label: 'Comment', type: 'long-text' },
      ],
    },
  },
];
