import { FormStep } from '@marketplace/core/forms/util';

/** What “Move money” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Move money',
    schema: {
      fields: [
        {
          name: 'fromAccount',
          label: 'From account',
          type: 'text',
          required: true,
        },
        { name: 'account', label: 'To account', type: 'text', required: true },
        {
          name: 'sum',
          label: 'Sum',
          type: 'number',
          required: true,
          min: 1,
          max: 100000000,
        },
        { name: 'valueDate', label: 'Value date', type: 'date' },
      ],
    },
  },
];
