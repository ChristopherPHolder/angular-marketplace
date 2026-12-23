import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Test data” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'kindThing',
          label: 'Kind of thing',
          type: 'choice',
          required: true,
          options: toOptions(['Listings', 'Orders', 'Payments', 'Messages']),
        },
        { name: 'many', label: 'How many', type: 'number', min: 1, max: 500 },
      ],
    },
  },
  {
    name: 'How',
    schema: {
      fields: [
        {
          name: 'includeSomeThat',
          label: 'Include some that fail',
          type: 'yes-no',
        },
        {
          name: 'keepDays',
          label: 'Keep it for days',
          type: 'number',
          min: 1,
          max: 30,
        },
      ],
    },
  },
];
