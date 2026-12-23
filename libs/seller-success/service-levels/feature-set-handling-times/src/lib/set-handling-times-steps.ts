import { FormStep } from '@marketplace/core/forms/util';

/** What “Set handling times” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set handling times',
    schema: {
      fields: [
        {
          name: 'handlingDays',
          label: 'Handling days',
          type: 'number',
          required: true,
          min: 0,
          max: 30,
        },
        {
          name: 'cutOffTime',
          label: 'Cut-off time',
          type: 'time',
          required: true,
        },
        { name: 'shipSaturdays', label: 'Ship on Saturdays', type: 'yes-no' },
      ],
    },
  },
];
