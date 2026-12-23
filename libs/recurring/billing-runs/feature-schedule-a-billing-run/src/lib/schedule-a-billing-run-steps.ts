import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule a billing run” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Schedule a billing run',
    schema: {
      fields: [
        { name: 'day', label: 'Day', type: 'date', required: true },
        {
          name: 'plansBill',
          label: 'Plans to bill',
          type: 'choice',
          required: true,
          options: toOptions(['All', 'Monthly', 'Yearly']),
        },
        {
          name: 'holdReviewFirst',
          label: 'Hold for review first',
          type: 'yes-no',
        },
      ],
    },
  },
];
