import { FormStep } from '@marketplace/core/forms/util';

/** What “Set up a rebate” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set up a rebate',
    schema: {
      fields: [
        { name: 'customer', label: 'Customer', type: 'text', required: true },
        {
          name: 'targetAmount',
          label: 'Target amount',
          type: 'number',
          required: true,
          min: 1000,
          max: 100000000,
        },
        {
          name: 'ratePercent',
          label: 'Rate in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 30,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'to', label: 'To', type: 'date', required: true },
      ],
    },
  },
];
