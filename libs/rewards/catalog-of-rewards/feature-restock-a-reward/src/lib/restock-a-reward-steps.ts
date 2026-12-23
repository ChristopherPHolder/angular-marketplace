import { FormStep } from '@marketplace/core/forms/util';

/** What “Restock a reward” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Restock a reward',
    schema: {
      fields: [
        {
          name: 'rewardTitle',
          label: 'Reward title',
          type: 'text',
          required: true,
        },
        {
          name: 'manyMore',
          label: 'How many more',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
        { name: 'expected', label: 'Expected on', type: 'date' },
      ],
    },
  },
];
