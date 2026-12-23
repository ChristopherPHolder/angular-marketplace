import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Replay a run” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Run',
    schema: {
      fields: [
        {
          name: 'runNumber',
          label: 'Run number',
          type: 'text',
          required: true,
        },
        {
          name: 'whichRecords',
          label: 'Which records',
          type: 'choice',
          required: true,
          options: toOptions(['All', 'Only the failed ones']),
        },
      ],
    },
  },
  {
    name: 'Safety',
    schema: {
      fields: [
        {
          name: 'whyReplay',
          label: 'Why replay',
          type: 'long-text',
          required: true,
        },
        {
          name: 'overwriteNewerData',
          label: 'Overwrite newer data',
          type: 'yes-no',
        },
      ],
    },
  },
];
