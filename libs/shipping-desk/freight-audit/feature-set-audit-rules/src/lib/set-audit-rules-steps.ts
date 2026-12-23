import { FormStep } from '@marketplace/core/forms/util';

/** What “Set audit rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set audit rules',
    schema: {
      fields: [
        {
          name: 'differenceAllowedPercent',
          label: 'Difference allowed in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 20,
        },
        {
          name: 'flagDuplicateTracking',
          label: 'Flag duplicate tracking numbers',
          type: 'yes-no',
        },
        {
          name: 'payByItself',
          label: 'Pay by itself below',
          type: 'number',
          min: 0,
          max: 100000,
        },
      ],
    },
  },
];
