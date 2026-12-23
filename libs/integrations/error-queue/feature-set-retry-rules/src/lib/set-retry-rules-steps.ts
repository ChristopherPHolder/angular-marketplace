import { FormStep } from '@marketplace/core/forms/util';

/** What “Set retry rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set retry rules',
    schema: {
      fields: [
        {
          name: 'manyAttempts',
          label: 'How many attempts',
          type: 'number',
          min: 0,
          max: 20,
        },
        {
          name: 'minutesBetweenAttempts',
          label: 'Minutes between attempts',
          type: 'number',
          min: 1,
          max: 1440,
        },
        {
          name: 'tellTeamAfter',
          label: 'Tell the team after how many failures',
          type: 'number',
          min: 1,
          max: 100,
        },
        { name: 'stopWrongData', label: 'Stop on wrong data', type: 'yes-no' },
      ],
    },
  },
];
