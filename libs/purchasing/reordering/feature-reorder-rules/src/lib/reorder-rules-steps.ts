import { FormStep } from '@marketplace/core/forms/util';

/** What “Reorder rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reorder rules',
    schema: {
      fields: [
        {
          name: 'reorderWhenDays',
          label: 'Reorder when days of stock fall below',
          type: 'number',
          required: true,
          min: 1,
          max: 90,
        },
        {
          name: 'safetyStockDays',
          label: 'Safety stock in days',
          type: 'number',
          min: 0,
          max: 60,
        },
        {
          name: 'orderEnoughMany',
          label: 'Order enough for how many days',
          type: 'number',
          required: true,
          min: 7,
          max: 180,
        },
        {
          name: 'roundUpFull',
          label: 'Round up to full boxes',
          type: 'yes-no',
        },
      ],
    },
  },
];
