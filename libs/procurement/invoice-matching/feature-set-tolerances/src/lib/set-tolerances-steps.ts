import { FormStep } from '@marketplace/core/forms/util';

/** What “Set tolerances” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set tolerances',
    schema: {
      fields: [
        {
          name: 'priceDifferencePercent',
          label: 'Price difference in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 20,
        },
        {
          name: 'highestAmountThat',
          label: 'Highest amount that passes',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
        {
          name: 'quantityDifferencePercent',
          label: 'Quantity difference in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 20,
        },
        { name: 'requireReceipt', label: 'Require a receipt', type: 'yes-no' },
      ],
    },
  },
];
