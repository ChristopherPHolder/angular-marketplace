import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Settle a rebate” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Settle a rebate',
    schema: {
      fields: [
        {
          name: 'programName',
          label: 'Program name',
          type: 'text',
          required: true,
        },
        {
          name: 'periodEnd',
          label: 'Period end',
          type: 'date',
          required: true,
        },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'payBy',
          label: 'Pay by',
          type: 'choice',
          options: toOptions(['Credit note', 'Bank transfer']),
        },
      ],
    },
  },
];
