import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a fallback queue” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a fallback queue',
    schema: {
      fields: [
        {
          name: 'teamUnmatchedCases',
          label: 'Team for unmatched cases',
          type: 'text',
          required: true,
        },
        {
          name: 'alertAfterHours',
          label: 'Alert after hours waiting',
          type: 'number',
          required: true,
          min: 1,
          max: 72,
        },
        { name: 'alertLead', label: 'Alert the lead', type: 'yes-no' },
      ],
    },
  },
];
