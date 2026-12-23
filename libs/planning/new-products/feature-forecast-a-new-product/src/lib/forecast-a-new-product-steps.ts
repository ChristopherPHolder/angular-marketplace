import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Forecast a new product” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Forecast a new product',
    schema: {
      fields: [
        {
          name: 'newItemName',
          label: 'New item name',
          type: 'text',
          required: true,
        },
        {
          name: 'similarItem',
          label: 'Similar item',
          type: 'text',
          required: true,
        },
        {
          name: 'firstMonthUnits',
          label: 'First month units',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'confidence',
          label: 'Confidence',
          type: 'choice',
          options: toOptions(['Low', 'Medium', 'High']),
        },
      ],
    },
  },
];
