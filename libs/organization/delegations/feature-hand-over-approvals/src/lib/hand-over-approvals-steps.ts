import { FormStep } from '@marketplace/core/forms/util';

/** What “Hand over approvals” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Hand over approvals',
    schema: {
      fields: [
        { name: 'stand', label: 'Stand-in', type: 'text', required: true },
        { name: 'firstDay', label: 'First day', type: 'date', required: true },
        { name: 'lastDay', label: 'Last day', type: 'date', required: true },
        {
          name: 'highestAmountThey',
          label: 'Highest amount they may approve',
          type: 'number',
          min: 0,
          max: 10000000,
        },
      ],
    },
  },
];
