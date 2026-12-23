import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Log waste” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Log waste',
    schema: {
      fields: [
        {
          name: 'siteOrigin',
          label: 'Site of origin',
          type: 'text',
          required: true,
        },
        {
          name: 'wasteType',
          label: 'Waste type',
          type: 'choice',
          required: true,
          options: toOptions([
            'Paper',
            'Plastic',
            'Food',
            'Electronics',
            'Mixed',
          ]),
        },
        {
          name: 'weightKilograms',
          label: 'Weight in kilograms',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
