import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Review a suggestion” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Review a suggestion',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions(['Accept', 'Change', 'Reject']),
        },
        { name: 'betterCode', label: 'Better code', type: 'text' },
        { name: 'why', label: 'Why', type: 'long-text' },
      ],
    },
  },
];
