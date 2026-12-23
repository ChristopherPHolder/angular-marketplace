import { FormStep } from '@marketplace/core/forms/util';

/** What “Compare plan changes” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Compare plan changes',
    schema: {
      fields: [
        { name: 'plan', label: 'Plan', type: 'text', required: true },
        {
          name: 'newMonthlyPrice',
          label: 'New monthly price',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        {
          name: 'keepOldPrice',
          label: 'Keep old price for current members',
          type: 'yes-no',
        },
      ],
    },
  },
];
