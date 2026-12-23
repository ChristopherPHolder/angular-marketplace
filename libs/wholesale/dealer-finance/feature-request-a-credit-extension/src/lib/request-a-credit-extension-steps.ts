import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a credit extension” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Amount',
    schema: {
      fields: [
        {
          name: 'additionalLimitEuro',
          label: 'Additional limit in euro',
          type: 'number',
          required: true,
          min: 500,
          max: 500000,
        },
        {
          name: 'neededUntil',
          label: 'Needed until',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'whyNeed',
          label: 'Why you need it',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
