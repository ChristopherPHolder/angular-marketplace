import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule cleaning” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Schedule cleaning',
    schema: {
      fields: [
        {
          name: 'assetClean',
          label: 'Asset to clean',
          type: 'text',
          required: true,
        },
        { name: 'neededBy', label: 'Needed by', type: 'date', required: true },
        {
          name: 'thorough',
          label: 'How thorough?',
          type: 'choice',
          options: toOptions(['Quick wipe', 'Full clean', 'Deep clean']),
        },
      ],
    },
  },
];
