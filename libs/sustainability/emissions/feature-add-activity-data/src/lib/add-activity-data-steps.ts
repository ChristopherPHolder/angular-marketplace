import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add activity data” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add activity data',
    schema: {
      fields: [
        {
          name: 'source',
          label: 'Source',
          type: 'choice',
          required: true,
          options: toOptions([
            'Electricity',
            'Gas',
            'Diesel',
            'Flights',
            'Freight',
          ]),
        },
        {
          name: 'amountUsed',
          label: 'Amount used',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'monthUse',
          label: 'Month of use',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
