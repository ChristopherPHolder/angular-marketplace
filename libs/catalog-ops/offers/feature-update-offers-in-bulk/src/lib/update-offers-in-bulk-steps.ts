import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Update offers in bulk” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Update offers in bulk',
    schema: {
      fields: [
        {
          name: 'whichOffers',
          label: 'Which offers?',
          type: 'choice',
          required: true,
          options: toOptions(['All live', 'One category', 'From a file']),
        },
        {
          name: 'priceChangePercent',
          label: 'Price change in percent',
          type: 'number',
          min: -50,
          max: 100,
        },
        {
          name: 'setStock',
          label: 'Set stock to',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
