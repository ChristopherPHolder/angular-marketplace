import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Buy offsets” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Buy offsets',
    schema: {
      fields: [
        {
          name: 'tonnesCo2',
          label: 'Tonnes of CO2',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'kindProject',
          label: 'Kind of project',
          type: 'choice',
          required: true,
          options: toOptions(['Forest', 'Renewables', 'Soil', 'Removal']),
        },
        {
          name: 'highestPricePer',
          label: 'Highest price per tonne',
          type: 'number',
          min: 1,
          max: 1000,
        },
      ],
    },
  },
];
