import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan a box edition” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan a box edition',
    schema: {
      fields: [
        { name: 'theme', label: 'Theme', type: 'text', required: true },
        { name: 'ships', label: 'Ships on', type: 'date', required: true },
        {
          name: 'productNumbersOne',
          label: 'Product numbers, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'numberBoxes',
          label: 'Number of boxes',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
];
