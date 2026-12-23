import { FormStep } from '@marketplace/core/forms/util';

/** What “Cap offer spend” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Cap offer spend',
    schema: {
      fields: [
        {
          name: 'offerCode',
          label: 'Offer code',
          type: 'text',
          required: true,
        },
        {
          name: 'highestTotalEuro',
          label: 'Highest total in euro',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
        {
          name: 'usesPerPerson',
          label: 'Uses per person',
          type: 'number',
          min: 1,
          max: 100,
        },
      ],
    },
  },
];
