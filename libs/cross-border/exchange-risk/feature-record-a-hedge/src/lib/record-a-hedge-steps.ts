import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record a hedge” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Hedge',
    schema: {
      fields: [
        {
          name: 'currency',
          label: 'Currency',
          type: 'choice',
          required: true,
          options: toOptions([
            'US dollar',
            'Pound',
            'Swiss franc',
            'Zloty',
            'Krona',
          ]),
        },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 1,
          max: 100000000,
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'agreedRate',
          label: 'Agreed rate',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
        { name: 'due', label: 'Due', type: 'date', required: true },
        { name: 'bank', label: 'Bank', type: 'text' },
      ],
    },
  },
];
