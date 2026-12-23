import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Test an approval rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Test an approval rule',
    schema: {
      fields: [
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        { name: 'unit', label: 'Unit', type: 'text', required: true },
        {
          name: 'category',
          label: 'Category',
          type: 'choice',
          options: toOptions(['Goods', 'Services', 'Software', 'Travel']),
        },
      ],
    },
  },
];
