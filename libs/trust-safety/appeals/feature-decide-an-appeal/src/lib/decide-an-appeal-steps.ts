import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decide an appeal” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Appeal',
    schema: {
      fields: [
        {
          name: 'appealNumber',
          label: 'Appeal number',
          type: 'text',
          required: true,
        },
        {
          name: 'outcome',
          label: 'Outcome',
          type: 'choice',
          required: true,
          options: toOptions(['Upheld', 'Partly reversed', 'Reversed']),
        },
      ],
    },
  },
  {
    name: 'Reasoning',
    schema: {
      fields: [
        {
          name: 'explainOutcome',
          label: 'Explain the outcome',
          type: 'long-text',
          required: true,
        },
        {
          name: 'restoreContentNow',
          label: 'Restore the content now',
          type: 'yes-no',
        },
      ],
    },
  },
];
