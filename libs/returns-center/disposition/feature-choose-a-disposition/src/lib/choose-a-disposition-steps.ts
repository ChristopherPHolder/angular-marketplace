import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Choose a disposition” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'lotItemNumber',
          label: 'Lot or item number',
          type: 'text',
          required: true,
        },
        {
          name: 'route',
          label: 'Route',
          type: 'choice',
          required: true,
          options: toOptions([
            'Back to stock',
            'Sell as used',
            'Repair',
            'Donate',
            'Recycle',
          ]),
        },
      ],
    },
  },
  {
    name: 'Value',
    schema: {
      fields: [
        {
          name: 'expectedValue',
          label: 'Expected value',
          type: 'number',
          min: 0,
          max: 100000,
        },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
