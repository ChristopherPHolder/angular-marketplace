import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Define a meter” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Define a meter',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'unit', label: 'Unit', type: 'text', required: true },
        {
          name: 'addUpBy',
          label: 'Add up by',
          type: 'choice',
          options: toOptions(['Sum', 'Highest value', 'Last value']),
        },
        {
          name: 'pricePerUnit',
          label: 'Price per unit',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
      ],
    },
  },
];
