import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Retry a batch” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Retry a batch',
    schema: {
      fields: [
        {
          name: 'batchName',
          label: 'Batch name',
          type: 'text',
          required: true,
        },
        {
          name: 'whichRows',
          label: 'Which rows?',
          type: 'choice',
          options: toOptions(['All rejected', 'Only corrected']),
        },
      ],
    },
  },
];
