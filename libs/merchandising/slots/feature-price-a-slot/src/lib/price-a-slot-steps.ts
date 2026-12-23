import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Price a slot” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Price',
    schema: {
      fields: [
        {
          name: 'whichPlace',
          label: 'Which place',
          type: 'choice',
          required: true,
          options: toOptions([
            'Hero banner',
            'Category strip',
            'Search top',
            'Checkout tile',
          ]),
        },
        {
          name: 'pricePerDay',
          label: 'Price per day',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        { name: 'validFrom', label: 'Valid from', type: 'date' },
      ],
    },
  },
  {
    name: 'Peaks',
    schema: {
      fields: [
        {
          name: 'surchargePeakWeeks',
          label: 'Surcharge in peak weeks in percent',
          type: 'number',
          min: 0,
          max: 200,
        },
      ],
    },
  },
];
