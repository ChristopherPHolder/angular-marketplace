import { FormStep } from '@marketplace/core/forms/util';

/** What “Copy listings to a market” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Copy',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'fromMarket',
          label: 'From market',
          type: 'text',
          required: true,
        },
        { name: 'market', label: 'To market', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Adjust',
    schema: {
      fields: [
        {
          name: 'translateTexts',
          label: 'Translate the texts',
          type: 'yes-no',
        },
        {
          name: 'changePricesBy',
          label: 'Change prices by percent',
          type: 'number',
          min: -50,
          max: 100,
        },
      ],
    },
  },
];
