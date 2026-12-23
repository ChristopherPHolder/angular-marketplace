import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a reward” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reward',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions(['Voucher', 'Goods', 'Experience', 'Donation']),
        },
      ],
    },
  },
  {
    name: 'Cost',
    schema: {
      fields: [
        {
          name: 'pointsNeeded',
          label: 'Points needed',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'manyAvailable',
          label: 'How many available',
          type: 'number',
          min: 0,
          max: 100000,
        },
        { name: 'description', label: 'Description', type: 'long-text' },
      ],
    },
  },
];
