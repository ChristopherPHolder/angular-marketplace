import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a currency price book” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a currency price book',
    schema: {
      fields: [
        {
          name: 'currency',
          label: 'Currency',
          type: 'choice',
          required: true,
          options: toOptions(['EUR', 'USD', 'GBP', 'CHF', 'SEK']),
        },
        {
          name: 'basePriceList',
          label: 'Base price list',
          type: 'text',
          required: true,
        },
        {
          name: 'refresh',
          label: 'Refresh',
          type: 'choice',
          options: toOptions(['Daily', 'Weekly', 'Never']),
        },
      ],
    },
  },
];
