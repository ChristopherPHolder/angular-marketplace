import { FormStep } from '@marketplace/core/forms/util';

/** What “Change renewal terms” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change renewal terms',
    schema: {
      fields: [
        {
          name: 'askDaysBefore',
          label: 'Ask days before the end',
          type: 'number',
          required: true,
          min: 7,
          max: 90,
        },
        { name: 'remindOnceMore', label: 'Remind once more', type: 'yes-no' },
        {
          name: 'largestIncreasePercent',
          label: 'Largest increase in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 50,
        },
      ],
    },
  },
];
