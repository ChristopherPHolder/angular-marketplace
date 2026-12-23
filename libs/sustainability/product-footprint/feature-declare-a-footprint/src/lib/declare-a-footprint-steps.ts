import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Declare a footprint” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Declare a footprint',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'kilogramsCo2',
          label: 'Kilograms of CO2',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'method',
          label: 'Method',
          type: 'choice',
          required: true,
          options: toOptions(['Measured', 'Supplier data', 'Industry average']),
        },
      ],
    },
  },
];
