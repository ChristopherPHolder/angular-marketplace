import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set auto conversion” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set auto conversion',
    schema: {
      fields: [
        {
          name: 'convertAboveThis',
          label: 'Convert above this balance',
          type: 'number',
          min: 0,
          max: 10000000,
        },
        {
          name: 'runEvery',
          label: 'Run every',
          type: 'choice',
          options: toOptions(['Day', 'Week', 'Month']),
        },
        {
          name: 'keepForeignAccounts',
          label: 'Keep foreign accounts for payments',
          type: 'yes-no',
        },
      ],
    },
  },
];
