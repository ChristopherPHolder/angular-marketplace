import { FormStep } from '@marketplace/core/forms/util';

/** What “Run a safety inspection” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Run a safety inspection',
    schema: {
      fields: [
        { name: 'building', label: 'Building', type: 'text', required: true },
        { name: 'fireExitsAre', label: 'Fire exits are clear', type: 'yes-no' },
        {
          name: 'extinguishersAreDate',
          label: 'Extinguishers are in date',
          type: 'yes-no',
        },
        { name: 'findings', label: 'Findings', type: 'long-text' },
      ],
    },
  },
];
