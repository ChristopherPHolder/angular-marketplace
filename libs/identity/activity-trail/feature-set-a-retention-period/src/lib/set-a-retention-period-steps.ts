import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a retention period” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a retention period',
    schema: {
      fields: [
        {
          name: 'monthsKeepSensitive',
          label: 'Months to keep sensitive actions',
          type: 'number',
          min: 6,
          max: 120,
        },
        {
          name: 'monthsKeepSign',
          label: 'Months to keep sign-ins',
          type: 'number',
          min: 1,
          max: 36,
        },
        {
          name: 'anonymiseNamesAfterwards',
          label: 'Anonymise names afterwards',
          type: 'yes-no',
        },
      ],
    },
  },
];
