import { FormStep } from '@marketplace/core/forms/util';

/** What “Reward slower delivery” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reward slower delivery',
    schema: {
      fields: [
        {
          name: 'daysPatience',
          label: 'Days of patience',
          type: 'number',
          min: 1,
          max: 14,
        },
        {
          name: 'voucherValue',
          label: 'Voucher value',
          type: 'number',
          min: 0,
          max: 50,
        },
        {
          name: 'showSavingsCheckout',
          label: 'Show the savings at checkout',
          type: 'yes-no',
        },
      ],
    },
  },
];
