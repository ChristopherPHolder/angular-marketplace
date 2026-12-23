import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Fee calculator” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sale',
    schema: {
      fields: [
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'category',
          label: 'Category',
          type: 'choice',
          options: toOptions([
            'Vehicles',
            'Homes',
            'Fashion',
            'Everything else',
          ]),
        },
        {
          name: 'plan',
          label: 'Plan',
          type: 'choice',
          options: toOptions(['Starter', 'Regular', 'Large']),
        },
      ],
    },
  },
  {
    name: 'Extras',
    schema: {
      fields: [
        { name: 'boosted', label: 'Boosted', type: 'yes-no' },
        {
          name: 'paidInstallments',
          label: 'Paid in installments',
          type: 'yes-no',
        },
      ],
    },
  },
];
