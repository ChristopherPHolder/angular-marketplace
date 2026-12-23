import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Boost a listing” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'How',
    schema: {
      fields: [
        {
          name: 'manyDays',
          label: 'For how many days',
          type: 'number',
          required: true,
          min: 1,
          max: 30,
        },
        {
          name: 'spendPerDay',
          label: 'Spend per day',
          type: 'number',
          required: true,
          min: 1,
          max: 500,
        },
      ],
    },
  },
  {
    name: 'Where',
    schema: {
      fields: [
        {
          name: 'where',
          label: 'Where',
          type: 'choice',
          required: true,
          options: toOptions(['Search', 'Similar listings', 'Both']),
        },
        { name: 'stopWhenSold', label: 'Stop when it is sold', type: 'yes-no' },
      ],
    },
  },
];
