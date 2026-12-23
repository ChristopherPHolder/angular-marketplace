import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set business hours” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set business hours',
    schema: {
      fields: [
        { name: 'opens', label: 'Opens at', type: 'time' },
        { name: 'closes', label: 'Closes at', type: 'time' },
        { name: 'openSaturdays', label: 'Open on Saturdays', type: 'yes-no' },
        {
          name: 'holidaysWeFollow',
          label: 'Holidays we follow',
          type: 'choice',
          options: toOptions(['National', 'Regional', 'None']),
        },
      ],
    },
  },
];
