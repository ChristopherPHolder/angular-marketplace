import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Hand over for recycling” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Load',
    schema: {
      fields: [
        {
          name: 'whatIsIt',
          label: 'What is it?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Electronics',
            'Batteries',
            'Metal',
            'Wood',
            'Mixed',
          ]),
        },
        {
          name: 'weightKilograms',
          label: 'Weight in kilograms',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Receiver',
    schema: {
      fields: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        { name: 'day', label: 'Day', type: 'date', required: true },
        {
          name: 'theySigned',
          label: 'They signed for it',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
