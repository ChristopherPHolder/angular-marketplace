import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Take a deposit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Take a deposit',
    schema: {
      fields: [
        {
          name: 'rentalNumber',
          label: 'Rental number',
          type: 'text',
          required: true,
        },
        {
          name: 'sumHold',
          label: 'Sum to hold',
          type: 'number',
          required: true,
          min: 10,
          max: 50000,
        },
        {
          name: 'paid',
          label: 'How it is paid',
          type: 'choice',
          required: true,
          options: toOptions(['Card', 'Bank transfer', 'Cash']),
        },
      ],
    },
  },
];
