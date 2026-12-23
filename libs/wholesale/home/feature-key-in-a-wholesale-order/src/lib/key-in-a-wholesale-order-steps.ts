import { FormStep } from '@marketplace/core/forms/util';

/** What “Key in a wholesale order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Dealer',
    schema: {
      fields: [
        {
          name: 'dealerNumber',
          label: 'Dealer number',
          type: 'text',
          required: true,
        },
        {
          name: 'theirOwnOrder',
          label: 'Their own order reference',
          type: 'text',
        },
        { name: 'whoOrdered', label: 'Who ordered', type: 'text' },
      ],
    },
  },
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'articleNumbersQuantities',
          label: 'Article numbers and quantities',
          type: 'long-text',
          required: true,
        },
        {
          name: 'wantedDeliveryDate',
          label: 'Wanted delivery date',
          type: 'date',
        },
        {
          name: 'partialDeliveryFine',
          label: 'Partial delivery is fine',
          type: 'yes-no',
        },
      ],
    },
  },
];
