import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decide on a deal” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Decide on a deal',
    schema: {
      fields: [
        {
          name: 'dealReference',
          label: 'Deal reference',
          type: 'text',
          required: true,
        },
        {
          name: 'outcome',
          label: 'Outcome',
          type: 'choice',
          required: true,
          options: toOptions(['Approve', 'Approve with changes', 'Decline']),
        },
        { name: 'conditions', label: 'Conditions', type: 'long-text' },
      ],
    },
  },
];
