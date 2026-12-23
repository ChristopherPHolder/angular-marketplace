import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decide on a change” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Decide on a change',
    schema: {
      fields: [
        {
          name: 'requestTitle',
          label: 'Request title',
          type: 'text',
          required: true,
        },
        {
          name: 'outcome',
          label: 'Outcome',
          type: 'choice',
          required: true,
          options: toOptions(['Accept', 'Decline', 'Needs more detail']),
        },
        { name: 'reasoning', label: 'Reasoning', type: 'long-text' },
      ],
    },
  },
];
