import { FormStep } from '@marketplace/core/forms/util';

/** What “Close the till” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Count',
    schema: {
      fields: [
        {
          name: 'cashCounted',
          label: 'Cash counted',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'cardSlips',
          label: 'Card slips',
          type: 'number',
          min: 0,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Difference',
    schema: {
      fields: [
        { name: 'whyDiffer', label: 'Why does it differ?', type: 'long-text' },
        {
          name: 'moneyTakenSafe',
          label: 'Money taken to the safe',
          type: 'yes-no',
        },
      ],
    },
  },
];
