import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set auto replenishment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set auto replenishment',
    schema: {
      fields: [
        {
          name: 'reorderBelowMany',
          label: 'Reorder below how many units',
          type: 'number',
          min: 0,
          max: 10000,
        },
        {
          name: 'fillUp',
          label: 'Fill up to',
          type: 'number',
          min: 1,
          max: 20000,
        },
        {
          name: 'order',
          label: 'Order on',
          type: 'choice',
          options: toOptions(['Monday', 'Wednesday', 'Friday']),
        },
        { name: 'askMeBefore', label: 'Ask me before sending', type: 'yes-no' },
      ],
    },
  },
];
