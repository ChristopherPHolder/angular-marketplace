import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set agent skills” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set agent skills',
    schema: {
      fields: [
        { name: 'agentName', label: 'Agent name', type: 'text' },
        { name: 'languagesSpoken', label: 'Languages spoken', type: 'text' },
        { name: 'handlesRefunds', label: 'Handles refunds', type: 'yes-no' },
        {
          name: 'level',
          label: 'Level',
          type: 'choice',
          options: toOptions(['Learning', 'Confident', 'Expert']),
        },
      ],
    },
  },
];
