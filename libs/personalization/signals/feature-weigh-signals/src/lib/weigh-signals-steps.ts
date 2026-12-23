import { FormStep } from '@marketplace/core/forms/util';

/** What “Weigh signals” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Weigh signals',
    schema: {
      fields: [
        {
          name: 'weightViews',
          label: 'Weight of views',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'weightSavedItems',
          label: 'Weight of saved items',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'weightPurchases',
          label: 'Weight of purchases',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'daysUntilSignal',
          label: 'Days until a signal counts half',
          type: 'number',
          min: 1,
          max: 365,
        },
      ],
    },
  },
];
